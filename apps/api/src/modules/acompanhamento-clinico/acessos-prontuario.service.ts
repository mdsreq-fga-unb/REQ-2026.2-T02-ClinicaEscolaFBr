import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  acessosProntuario,
  auditoria,
  casos,
  inscricoes,
  prontuarios,
  usuarios,
  type Db,
} from '@clinica/database';
import {
  TAMANHO_PAGINA_ACESSOS,
  type FiltroAcessos,
  type ListaAcessosProntuario,
  type AcessoAoProntuario,
  type OperacaoAcesso,
} from '@clinica/shared';
import { and, count, desc, eq, gte, ilike, inArray, lt } from 'drizzle-orm';
import { AuditoriaService } from '../../auditoria/auditoria.service';
import { DB } from '../../database/database.module';

// Nomes gravados pela política, inclusive os legados. Novas operações devem ser
// classificadas aqui na mesma PR que as introduzir (projeto RF56, #251).
export const OPERACOES_PRONTUARIO: Record<
  string,
  Exclude<OperacaoAcesso, 'acesso_negado'>
> = {
  consultar_prontuario: 'visualizacao',
  consultar_historico_evolucoes: 'visualizacao',
  consultar_evolucao: 'visualizacao',
  registrar_dados_iniciais: 'criacao',
  registrar_anamnese: 'criacao',
  registrar_contrato: 'criacao',
  registrar_evolucao: 'criacao',
  marcar_sessao_realizada: 'alteracao',
  corrigir_evolucao: 'alteracao',
  complementar_evolucao: 'criacao',
  validar_evolucao: 'alteracao',
  // Relatório final (RF33): a consulta e a página de impressão são leitura; a
  // impressão e a entrega criam registros.
  consultar_relatorio_final: 'visualizacao',
  abrir_impressao_relatorio_final: 'visualizacao',
  imprimir_relatorio_final: 'criacao',
  registrar_entrega_relatorio_final: 'criacao',
  // Elaboração, envio e decisão do relatório final (RF33).
  consultar_elaboracao_relatorio_final: 'visualizacao',
  salvar_rascunho_relatorio_final: 'alteracao',
  enviar_relatorio_final: 'criacao',
  decidir_relatorio_final: 'alteracao',
};

export function tipoDeAcesso(
  operacao: string,
  permitido: boolean,
): OperacaoAcesso {
  if (!permitido) return 'acesso_negado';
  const tipo = Object.hasOwn(OPERACOES_PRONTUARIO, operacao)
    ? OPERACOES_PRONTUARIO[operacao]
    : undefined;
  if (!tipo)
    throw new InternalServerErrorException(
      'Não foi possível classificar o registro de acesso.',
    );
  return tipo;
}

// O que foi acessado ou feito em cada operação, para a coordenação saber exatamente
// o que aconteceu, e não só o tipo do acesso (DF77). Sem conteúdo clínico (RNF17).
// Cada nome de OPERACOES_PRONTUARIO tem a sua descrição (o teste confere).
export const DESCRICOES_PRONTUARIO: Record<string, string> = {
  consultar_prontuario: 'Abertura do prontuário',
  consultar_historico_evolucoes: 'Consulta do histórico de evoluções',
  consultar_evolucao: 'Abertura da evolução de uma sessão',
  registrar_dados_iniciais: 'Registro dos dados iniciais (anamnese e contrato)',
  registrar_anamnese: 'Registro da anamnese',
  registrar_contrato: 'Registro do contrato terapêutico',
  registrar_evolucao: 'Registro da evolução de uma sessão',
  marcar_sessao_realizada: 'Sessão marcada como realizada',
  corrigir_evolucao: 'Correção da evolução de uma sessão',
  complementar_evolucao: 'Complemento da evolução de uma sessão',
  validar_evolucao: 'Validação da evolução de uma sessão',
  consultar_relatorio_final: 'Consulta do relatório final',
  abrir_impressao_relatorio_final: 'Abertura do relatório final para impressão',
  imprimir_relatorio_final: 'Impressão do relatório final',
  registrar_entrega_relatorio_final: 'Registro da entrega do relatório final',
  consultar_elaboracao_relatorio_final:
    'Abertura da elaboração do relatório final',
  salvar_rascunho_relatorio_final: 'Rascunho do relatório final salvo',
  enviar_relatorio_final: 'Envio do relatório final para revisão',
  decidir_relatorio_final: 'Decisão do supervisor sobre o relatório final',
};

// Descrição mostrada na linha. Na tentativa negada, diz o que se tentou fazer.
export function descricaoDoAcesso(operacao: string, permitido: boolean) {
  const descricao = Object.hasOwn(DESCRICOES_PRONTUARIO, operacao)
    ? DESCRICOES_PRONTUARIO[operacao]
    : null;
  if (permitido) return descricao ?? 'Acesso ao prontuário';
  return descricao
    ? `${descricao} (tentativa negada)`
    : 'Tentativa de acesso ao prontuário (negada)';
}

// Exportações do relatório institucional (RF49), gravadas na auditoria geral. O
// RNF48 pede que a coordenação consulte quem exportou, quando e o período: elas
// entram no registro de acessos como visualização, sem paciente, ao lado dos
// acessos ao prontuário. Só a coordenação exporta, então o perfil é o dela.
export const OPERACAO_EXPORTACAO = 'exportar_relatorio_institucional';
const TIPO_EXPORTACAO: Exclude<OperacaoAcesso, 'acesso_negado'> =
  'visualizacao';

const dataBr = (iso: unknown) =>
  typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso)
    ? iso.split('-').reverse().join('/')
    : null;

export function descricaoDaExportacao(dados: unknown) {
  const { inicio, fim } = (dados ?? {}) as { inicio?: unknown; fim?: unknown };
  const de = dataBr(inicio);
  const ate = dataBr(fim);
  return de && ate
    ? `Exportação do relatório institucional em PDF, período de ${de} a ${ate}`
    : 'Exportação do relatório institucional em PDF';
}

// Do mais recente ao mais antigo, com o mesmo desempate da consulta (id).
const maisRecente = (
  a: { dataHora: Date; id: string },
  b: { dataHora: Date; id: string },
) =>
  b.dataHora.getTime() - a.dataHora.getTime() ||
  (a.id < b.id ? 1 : a.id > b.id ? -1 : 0);

// % e _ digitados são caracteres do nome, não curingas da pesquisa SQL.
const trecho = (nome: string) => `%${nome.replace(/[\\%_]/g, '\\$&')}%`;

@Injectable()
export class AcessosProntuarioService {
  constructor(
    @Inject(DB) private readonly db: Db,
    private readonly auditoria: AuditoriaService,
  ) {}

  async consultar(
    filtro: FiltroAcessos,
    usuarioId: string,
  ): Promise<ListaAcessosProntuario> {
    const fimExclusivo = filtro.fim
      ? new Date(`${filtro.fim}T00:00:00-03:00`)
      : undefined;
    if (fimExclusivo) fimExclusivo.setUTCDate(fimExclusivo.getUTCDate() + 1);
    const condicao = and(
      filtro.pacienteId ? eq(inscricoes.id, filtro.pacienteId) : undefined,
      filtro.usuarioId
        ? eq(acessosProntuario.usuarioId, filtro.usuarioId)
        : undefined,
      filtro.paciente
        ? ilike(inscricoes.nomeCompleto, trecho(filtro.paciente))
        : undefined,
      filtro.usuario ? ilike(usuarios.nome, trecho(filtro.usuario)) : undefined,
      filtro.inicio
        ? gte(
            acessosProntuario.criadoEm,
            new Date(`${filtro.inicio}T00:00:00-03:00`),
          )
        : undefined,
      fimExclusivo ? lt(acessosProntuario.criadoEm, fimExclusivo) : undefined,
      // A operação mostrada é derivada do nome gravado (tipoDeAcesso): a negada
      // é a não permitida; as outras, as permitidas com nomes daquele tipo.
      filtro.operacao === 'acesso_negado'
        ? eq(acessosProntuario.permitido, false)
        : filtro.operacao
          ? and(
              eq(acessosProntuario.permitido, true),
              inArray(
                acessosProntuario.operacao,
                Object.keys(OPERACOES_PRONTUARIO).filter(
                  (nome) => OPERACOES_PRONTUARIO[nome] === filtro.operacao,
                ),
              ),
            )
          : undefined,
    );
    // As exportações não têm paciente nem tentativa negada: saem com o filtro de
    // paciente, com "acesso negado" e com os outros tipos de operação.
    const comExportacoes =
      !filtro.pacienteId &&
      !filtro.paciente &&
      (!filtro.operacao || filtro.operacao === TIPO_EXPORTACAO);
    const condicaoExportacoes = and(
      eq(auditoria.operacao, OPERACAO_EXPORTACAO),
      filtro.usuarioId ? eq(auditoria.usuarioId, filtro.usuarioId) : undefined,
      filtro.usuario ? ilike(usuarios.nome, trecho(filtro.usuario)) : undefined,
      filtro.inicio
        ? gte(auditoria.criadoEm, new Date(`${filtro.inicio}T00:00:00-03:00`))
        : undefined,
      fimExclusivo ? lt(auditoria.criadoEm, fimExclusivo) : undefined,
    );
    // Para a página pedida, basta o começo de cada lista até o fim dela.
    const ate = filtro.pagina * TAMANHO_PAGINA_ACESSOS;
    return this.db.transaction(
      async (tx) => {
        // Projeção explícita: nenhuma coluna clínica é carregada nem decifrada.
        const linhas = await tx
          .select({
            id: acessosProntuario.id,
            dataHora: acessosProntuario.criadoEm,
            usuario: usuarios.nome,
            perfil: acessosProntuario.perfil,
            paciente: inscricoes.nomeCompleto,
            operacao: acessosProntuario.operacao,
            permitido: acessosProntuario.permitido,
          })
          .from(acessosProntuario)
          .innerJoin(usuarios, eq(usuarios.id, acessosProntuario.usuarioId))
          .leftJoin(
            prontuarios,
            eq(prontuarios.id, acessosProntuario.prontuarioId),
          )
          .leftJoin(casos, eq(casos.id, prontuarios.casoId))
          .leftJoin(inscricoes, eq(inscricoes.id, casos.inscricaoId))
          .where(condicao)
          .orderBy(desc(acessosProntuario.criadoEm), desc(acessosProntuario.id))
          .limit(ate);
        const [contagem] = await tx
          .select({ total: count() })
          .from(acessosProntuario)
          .innerJoin(usuarios, eq(usuarios.id, acessosProntuario.usuarioId))
          .leftJoin(
            prontuarios,
            eq(prontuarios.id, acessosProntuario.prontuarioId),
          )
          .leftJoin(casos, eq(casos.id, prontuarios.casoId))
          .leftJoin(inscricoes, eq(inscricoes.id, casos.inscricaoId))
          .where(condicao);
        // Da auditoria, só o que a linha mostra: quem, quando e o período.
        const exportacoes = comExportacoes
          ? await tx
              .select({
                id: auditoria.id,
                dataHora: auditoria.criadoEm,
                usuario: usuarios.nome,
                dados: auditoria.dadosNovos,
              })
              .from(auditoria)
              .innerJoin(usuarios, eq(usuarios.id, auditoria.usuarioId))
              .where(condicaoExportacoes)
              .orderBy(desc(auditoria.criadoEm), desc(auditoria.id))
              .limit(ate)
          : [];
        const [contagemExportacoes] = comExportacoes
          ? await tx
              .select({ total: count() })
              .from(auditoria)
              .innerJoin(usuarios, eq(usuarios.id, auditoria.usuarioId))
              .where(condicaoExportacoes)
          : [{ total: 0 }];
        const doProntuario = linhas.map(
          ({ permitido, operacao, dataHora, ...linha }) => ({
            dataHora,
            acesso: {
              ...linha,
              dataHora: dataHora.toISOString(),
              operacao: tipoDeAcesso(operacao, permitido),
              descricao: descricaoDoAcesso(operacao, permitido),
            } satisfies AcessoAoProntuario,
          }),
        );
        const exportadas = exportacoes.map(
          ({ id, dataHora, usuario, dados }) => ({
            dataHora,
            acesso: {
              id,
              dataHora: dataHora.toISOString(),
              usuario,
              perfil: 'coordenacao',
              paciente: null,
              operacao: TIPO_EXPORTACAO,
              descricao: descricaoDaExportacao(dados),
            } satisfies AcessoAoProntuario,
          }),
        );
        const acessos = [...doProntuario, ...exportadas]
          .sort((a, b) =>
            maisRecente(
              { dataHora: a.dataHora, id: a.acesso.id },
              { dataHora: b.dataHora, id: b.acesso.id },
            ),
          )
          .slice(ate - TAMANHO_PAGINA_ACESSOS, ate)
          .map((l) => l.acesso);
        const total = contagem.total + contagemExportacoes.total;
        await this.auditoria.registrar(
          {
            usuarioId,
            operacao: 'consultar_registro_acessos',
            entidade: 'acessos_prontuario',
            dadosNovos: { pagina: filtro.pagina, total },
          },
          tx,
        );
        return {
          acessos,
          total,
          pagina: filtro.pagina,
          tamanhoPagina: TAMANHO_PAGINA_ACESSOS,
        };
      },
      { isolationLevel: 'repeatable read' },
    );
  }
}
