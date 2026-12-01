# Análise do Feedback da Verificação Cruzada { #83-analise-do-feedback-da-verificacao-cruzada }

!!! abstract "Na estrutura de requisitos"
    Esta página guarda a avaliação externa dos requisitos e as pendências ainda abertas com a FBr. O que já foi decidido vai para o [Registro de Decisões com a FBr](decisoes-fbr.md) e para o RF. Como as informações se ligam e são atualizadas: [Organização e atualização](../visao-geral/organizacao-e-atualizacao.md).

Esta seção registra a análise dos apontamentos feitos pela equipe **Sem Requisitos** na verificação cruzada dos requisitos funcionais (RFs) e não funcionais (RNFs), realizada entre 22/09 e 24/09/2026 ([cronograma da Unidade 2](../historico/unidade-2/cronograma.md)). Cada apontamento foi analisado pelo integrante responsável pela CP correspondente, que corrigiu o requisito quando pertinente e registrou a decisão tomada, com a justificativa. As decisões são revisadas em conjunto pela equipe, com participação do monitor, antes da publicação da versão final.

A planilha original de apontamentos da equipe **Sem Requisitos**, com as colunas **Decisão da equipe** e **Justificativa e ajuste realizado** desta análise preenchidas para todos os RFs e RNFs, está disponível para consulta e conferência cruzada com as tabelas abaixo: [planilha de decisões da equipe (Excel)](../assets/Feedbacks_semrequisitos_to_storm_com_decisoes.xlsx) ou [versão em PDF](../assets/Feedbacks_semrequisitos_to_storm_com_decisoes.pdf).

As decisões seguem as categorias abaixo:

| Decisão                 | Significado                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Aceito**              | O apontamento procede e o requisito foi corrigido conforme o ajuste recomendado ou de forma equivalente.     |
| **Parcialmente aceito** | O apontamento procede em parte; parte do ajuste foi feita e o restante foi descartado ou depende da FBr.     |
| **Não aceito**          | O apontamento não procede; o requisito foi mantido, com a justificativa registrada.                           |
| **Não aplicável**       | A verificação não identificou problema no requisito ("OK"); nenhuma alteração foi necessária.                |

**Do apontamento à conferência.** Esta página é a fonte única da verificação cruzada: as outras páginas apontam para cá, sem repetir a avaliação. Cada apontamento aceito virou uma alteração no requisito, feita na Unidade 2 e entregue na [release `unidade-2`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/releases/tag/unidade-2). A conferência posterior foi feita nas features que tiveram o DoR avaliado, nos Ciclos 3 a 6 (as exceções estão no [DoR e DoD](dor-dod.md)): os critérios de clareza e de critérios de aceitação (R2 e R3 do [DoR](dor-dod.md)) foram conferidos contra a declaração vigente do requisito, e o que ainda estava errado foi corrigido numa PR própria, com a versão no [histórico](../index.md#historico-de-revisao) e o registro na issue da feature. Os apontamentos aceitos em parte, que dependiam da FBr, estão nas [pendências de validação](#pendencias-de-validacao-com-a-fbr) até a resposta.

## Requisitos funcionais

### Inscrição on-line (CP1)

| Requisito | Tipo apontado  | Decisão       | Justificativa e alteração realizada |
| --------- | -------------- | ------------- | ----------------------------------- |
| RF1       | Inconsistência | Aceito        | Foram incluídos telefone celular e e-mail, com exigência de ao menos um canal válido e indicação do canal preferencial. Também foram definidos no formulário os campos de triagem usados pelo RF4: queixa, percepção de urgência e histórico relevante informado. |
| RF2       | OK             | Não aplicável | Nenhum problema identificado. |
| RF3       | OK             | Não aplicável | Nenhum problema identificado. |

### Triagem e Sinalização de Casos (CP2)

| Requisito | Tipo apontado  | Decisão | Justificativa e alteração realizada |
| --------- | -------------- | ------- | ----------------------------------- |
| RF4       | Ambiguidade    | Aceito  | A condição aberta foi eliminada: queixa, percepção de urgência e histórico relevante passaram a ser campos definidos no RF1 e são apresentados na triagem. |
| RF5       | Verificabilidade | Aceito | As regras de sinalização passaram a exigir versão identificada, data de vigência, aprovação da coordenação e histórico de publicação. Na ausência de regra vigente, o sistema apresenta as respostas sem produzir sinalização automática. |
| RF6       | Clareza        | Aceito  | Os perfis autorizados foram definidos como supervisor e coordenação, e a apresentação textual dos critérios vermelho/amarelo/verde passou de opcional para obrigatória, sem sugestão automática de cor. |

### Fila de Espera e Consulta de Posição (CP3)

| Requisito | Tipo apontado      | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------ | ------------- | ----------------------------------- |
| RF7       | OK                 | Não aplicável | Nenhum problema identificado. |
| RF8       | Redundância parcial | Aceito       | O RF8 foi reduzido ao fluxo funcional da consulta e passou a referenciar o RF52 para verificação de identidade e os RNF6/RNF7 para privacidade e comunicação, sem repetir essas regras. |
| RF9       | Lacuna             | Aceito        | A feature passou a permitir que a coordenação cadastre, revise e publique o conteúdo institucional da fila, preservando versões anteriores e expondo ao público apenas a versão vigente. |

### Agendamento, Confirmação e Remarcação (CP4)

| Requisito | Tipo apontado    | Decisão           | Justificativa e alteração realizada |
| --------- | ---------------- | ----------------- | ----------------------------------- |
| RF10      | Lacuna           | Aceito            | Sem horário de término não havia como verificar a sobreposição. A sessão passou a ter horário de início e término, com o término calculado pela duração padrão (parâmetro configurável pela coordenação, padrão de 50 minutos). A sobreposição foi definida como interseção dos intervalos, e sessões em sequência (término = início) foram explicitamente permitidas, com critérios de aceitação para os dois casos. |
| RF11      | OK               | Não aplicável     | Nenhum problema identificado. |
| RF12      | Inconsistência   | Aceito            | A descrição proibia a segunda remarcação e o critério a permitia com justificativa. Foi definido que o limite de uma remarcação a pedido do paciente admite exceção, que somente a coordenação pode aprovar, com registro da justificativa, do aprovador e da data/hora. Também foi explicitado que o reagendamento motivado pela ausência do estagiário (RF16/RF17) não conta para o limite do paciente. |
| RF13      | Verificabilidade | Aceito            | A antecedência passou a ser o parâmetro "antecedência do lembrete", configurável pela coordenação, com padrão de 24 horas. Foram definidos o comportamento para sessões agendadas com menos antecedência (envio imediato) e a aplicação do novo valor às sessões ainda não lembradas. O valor padrão será validado com a FBr. |
| RF14      | Verificabilidade | Aceito            | O prazo passou a ser o parâmetro "prazo de confirmação de presença", configurável pela coordenação, com padrão de até 12 horas antes da sessão, e os critérios de aceitação ganharam horários concretos. O valor padrão será validado com a FBr. |
| RF15      | Verificabilidade | Aceito            | A antecedência mínima passou a ser o parâmetro "antecedência mínima para cancelamento sem falta", configurável pela coordenação, com padrão de 24 horas. Os limites exatos foram definidos (igual ou maior que o mínimo: no prazo; menor: fora do prazo e conta como falta; após o início: não pode cancelar). O valor padrão será validado com a FBr. |
| RF16      | OK               | Não aplicável     | Nenhum problema identificado. |
| RF17      | OK               | Não aplicável     | Nenhum problema identificado. |

### Distribuição de Casos entre Supervisores e Estagiários (CP5)

| Requisito | Tipo apontado  | Decisão             | Justificativa e alteração realizada |
| --------- | -------------- | ------------------- | ----------------------------------- |
| RF18      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF19      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF20      | Lacuna         | Aceito              | A área de especialidade exigida pelo caso passou a ser registrada pela equipe clínica no mesmo momento em que confirma a prioridade (RF6, CP2), tornando-se a origem consumida pela distribuição; quando nenhuma área é indicada, o caso pode ser distribuído a qualquer supervisor compatível. O modelo de domínio da CP2, o RF6 e a rastreabilidade do RF20 foram atualizados. |
| RF21      | Lacuna         | Parcialmente aceito | "Estagiário ativo no semestre" passou a ser definido como o estagiário com conta institucional ativa (RF53/RF54), condição já registrada e testável. A gestão de semestres letivos e do vínculo acadêmico do estagiário com a instituição de ensino permanece fora do escopo do sistema, que trata apenas do acesso institucional controlado pela coordenação. |
| RF22      | Inconsistência | Aceito              | A descrição foi ajustada para incluir estagiário e supervisor entre os perfis que consultam os responsáveis pelo caso, alinhando-a ao critério de aceitação já existente. |
| RF23      | Verificabilidade | Aceito            | Foram acrescentados critérios de aceitação para a consulta do supervisor (casos próprios e dos estagiários sob sua supervisão) e para a tentativa de consulta sem vínculo com o caso, que passa a ser negada. |
| RF24      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF25      | Ambiguidade    | Aceito              | A transferência foi delimitada por perfil: o supervisor responsável só pode transferir o caso para outro estagiário sob sua própria supervisão; a transferência para outro supervisor passou a ser ação exclusiva da coordenação, coerente com o RNF16. Foram acrescentados critérios de aceitação para as duas hipóteses e para a tentativa indevida do supervisor. |
| RF26      | Clareza        | Aceito              | Foram definidos os perfis autorizados a consultar o histórico: o estagiário e o supervisor responsáveis vigentes; qualquer supervisor que já tenha figurado no histórico, restrito ao próprio período; e a coordenação, sem restrição. Foram acrescentados critérios de aceitação para essas hipóteses e para a negativa a quem nunca teve vínculo com o caso. |


### Prontuário Eletrônico (CP6)

| Requisito | Tipo apontado  | Decisão | Justificativa e alteração realizada |
| --------- | -------------- | ------- | ----------------------------------- |
| RF27      | Verificabilidade | Aceito | Foi definido o conjunto mínimo verificável do prontuário: identificação do paciente, caso e ciclo; responsáveis; sessões; evoluções com correções e complementos; e relatório final, quando existente. |

### Registro de Evolução por Sessão (CP7)

| Requisito | Tipo apontado | Decisão       | Justificativa e alteração realizada |
| --------- | ------------- | ------------- | ----------------------------------- |
| RF28      | OK            | Não aplicável | Nenhum problema identificado. |
| RF29      | Inconsistência | Aceito       | O motivo passou a ser obrigatório em toda correção, alinhando o RF29 ao RNF28. |
| RF30      | OK            | Não aplicável | Nenhum problema identificado. |
| RF31      | Incompletude  | Aceito        | A consulta de uma sessão passou a apresentar o original, todas as correções e todos os complementos, distinguindo revisão de conteúdo de informação adicional. |
| RF32      | Incompletude  | Aceito        | O histórico consolidado passou a exigir original, correções e complementos por sessão, com tipo, autor, data/hora e ordem cronológica. |

### Geração do Relatório Final de Evolução (CP8)

| Requisito | Tipo apontado | Decisão | Justificativa e alteração realizada |
| --------- | ------------- | ------- | ----------------------------------- |
| RF33      | Incompletude  | Aceito  | Foram detalhados os campos obrigatórios, estados, versionamento, submissão, devolução, aprovação, assinatura manuscrita, geração em PDF, impressão pela secretaria e entrega presencial ao paciente ou responsável. |

### Controle de Assiduidade e Alertas (CP9)

| Requisito | Tipo apontado             | Decisão             | Justificativa e alteração realizada |
| --------- | ------------------------- | ------------------- | ----------------------------------- |
| RF34      | OK                        | Não aplicável       | Nenhum problema identificado. O critério de aceitação foi apenas ajustado para não confundir "comparecimento" com a confirmação de presença do RF14 (ver ajustes de consistência). |
| RF35      | Inconsistência            | Aceito              | Mantida a regra confirmada pela Clínica Escola: duas faltas no ciclo de atendimento, consecutivas ou não. O título passou a "Contabilizar faltas do paciente no ciclo", e a descrição, os critérios, o modelo de domínio da CP9, a lista de features e o RNF32 foram uniformizados; o modelo de domínio não diz mais que a contagem é zerada por comparecimento. A ausência de confirmação (RF14) deixou de contar como falta, para não penalizar um paciente que compareceu sem confirmar. |
| RF36      | Inconsistência            | Aceito              | O gatilho do alerta foi alinhado à regra do RF35 (duas faltas no ciclo, consecutivas ou não). |
| RF37      | Escopo amplo e ambiguidade | Parcialmente aceito | A realocação foi retirada do requisito: não é automática e é confirmada pelo supervisor do estagiário ao vincular o novo paciente (RF21), após a distribuição pela coordenação (RF20), quando necessária. Desligamento e liberação da vaga foram mantidos no mesmo requisito, agora descritos como duas etapas distintas, porque a liberação é efeito automático do desligamento, sem ator nem decisão própria (RNF34); separá-los criaria um requisito sem interação do usuário. |
| RF38      | OK                        | Não aplicável       | Nenhum problema identificado. O critério da reversão com vaga não realocada foi ajustado para refletir o novo RF37 (restauração do vínculo e das sessões). |
| RF39      | OK                        | Não aplicável       | Nenhum problema identificado. |
| RF40      | Escopo amplo e lacuna     | Aceito              | Separado em três requisitos, espelhando a estrutura do controle de faltas do paciente: RF40 — Contabilizar faltas do estagiário no semestre; RF63 — Sinalizar reprovação do estagiário por faltas; RF64 — Registrar decisão institucional sobre a reprovação do estagiário. O encerramento da sinalização foi definido: ela termina quando a coordenação registra a decisão (reprovação confirmada ou não aplicada, com justificativa). Os novos requisitos receberam numeração a partir de RF63 para não alterar os IDs RF1–RF62 já usados na avaliação de valor de negócio da FBr e na pontuação de esforço. |

### Registros Administrativos do Atendimento (CP10)

| Requisito | Tipo apontado  | Decisão | Justificativa e alteração realizada |
| --------- | -------------- | ------- | ----------------------------------- |
| RF41      | Ambiguidade    | Aceito  | O valor de R$ 35,00 passou a ser um parâmetro institucional configurável exclusivamente pela coordenação (não pela secretaria), com o padrão de R$ 35,00 mantido; toda alteração é registrada com valor anterior, novo valor, autor e data/hora, e vale só para pagamentos registrados depois dela. Foram acrescentados critérios de aceitação para a alteração do parâmetro e para a tentativa por perfil não autorizado. |
| RF42      | Inconsistência | Aceito  | A descrição passou a mencionar explicitamente o estagiário entre os perfis que consultam a contribuição social, restrito aos pacientes vinculados a ele e apenas à situação (sem forma de pagamento), alinhando a descrição ao critério de aceitação já existente. |
| RF43      | OK             | Não aplicável | Nenhum problema identificado. |
| RF44      | Inconsistência | Aceito  | "Usuário autenticado" foi substituído por "secretaria, ou paciente/responsável com identidade verificada (RF52)", já que esse público não possui conta nem senha (CP12). A dependência do RF52 foi explicitada na rastreabilidade. |
| RF45      | Incompletude   | Aceito  | Foram acrescentados critérios de aceitação para a presença de assinatura, carimbo e número de CRP no documento, para o bloqueio da emissão ao responsável de paciente menor de idade sem a Autorização preenchida, e para a ausência de download ou envio por e-mail. A referência a "paciente autenticado" também foi corrigida para "identidade verificada (RF52)". |
| RF46      | Clareza        | Aceito  | Foram definidos os perfis autorizados a solicitar a reemissão: os mesmos autorizados a emitir a declaração original (RF45) — secretaria, para qualquer paciente, e paciente/responsável com identidade verificada, exclusivamente para as próprias sessões. Foi acrescentado critério de aceitação para a tentativa de reemissão de declaração de outro paciente. |
| RF47      | Verificabilidade | Aceito | Os dados retornados pela consulta pública foram enumerados: para código válido e vigente, confirmação de autenticidade, nome do paciente, data e horário da sessão e nome do estagiário (os mesmos já impressos na declaração), sem dado clínico; para código inexistente, mensagem genérica; para declaração cujo registro foi corrigido após a emissão, aviso de desatualização, sem exibir os dados anteriores. O RNF45 foi ajustado à mesma definição. |

### Indicadores e Relatórios Institucionais (CP11)

| Requisito | Tipo apontado | Decisão | Justificativa e alteração realizada |
| --------- | ------------- | ------- | ----------------------------------- |
| RF48      | Ambiguidade   | Aceito  | Os indicadores foram classificados em "de posição" (vagas ocupadas e distribuição por supervisor), calculados na data de referência (fim da data final do intervalo, ou o momento da consulta quando a data final é hoje), e "de fluxo" (tempo médio de espera e taxa de evasão), calculados sobre todo o intervalo. Foram definidos a fórmula de cada indicador, o conceito de paciente em atendimento ativo, a precisão (uma casa decimal) e a origem do total de vagas ofertadas (capacidade registrada pela coordenação no RF9, sem estimativa quando ausente). |
| RF49      | Escopo amplo  | Aceito  | A apresentação em tela já era atendida pelo RF48, o que duplicava o escopo. O RF49 passou a tratar só da exportação ("Exportar relatório institucional em PDF"), com o conteúdo mínimo do arquivo definido. Os RNF47 e RNF48 foram ajustados à nova divisão. |

### Segurança, Sigilo e Controle de Acesso (CP12)

| Requisito | Tipo apontado  | Decisão             | Justificativa e alteração realizada |
| --------- | -------------- | ------------------- | ----------------------------------- |
| RF50      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF51      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF52      | Incompletude   | Aceito              | Foram definidos o formato e a validade do código (6 dígitos, 10 minutos, uso único), o limite de tentativas (5 por código), a regra de reenvio (após 60 segundos, invalidando o anterior), o bloqueio contra solicitações abusivas (3 códigos por identificador em 60 minutos, com bloqueio de 60 minutos) e as mensagens genéricas. Os valores são uma proposta técnica da equipe e passam a ser a referência do RNF6 (CP3). |
| RF53      | Lacuna         | Aceito              | Foi declarado o fluxo de convite e ativação: o usuário é criado como "pendente de ativação", recebe por e-mail um link de uso único válido por 72 horas, define a própria senha (conforme o RNF49) e só então consegue se autenticar. A coordenação pode reenviar o convite e nunca define nem vê a senha. |
| RF54      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF55      | Rastreabilidade | Aceito             | As referências foram corrigidas: o prontuário (CP6) reúne os registros de evolução (CP7) e o relatório final (CP8). A regra de acesso não foi alterada. |
| RF56      | OK             | Não aplicável       | Nenhum problema identificado. |
| RF57      | Incompletude   | Parcialmente aceito | A revogação foi declarada em um novo requisito, RF65 — Registrar revogação do consentimento, com efeitos (saída da fila, bloqueio de agendamentos e comunicações, sinalização para encerramento do atendimento) e retenção (guarda mínima de 5 anos do registro documental, Resolução CFP nº 1/2009, e LGPD, art. 16, I). O termo passou a informar o prazo de guarda e a forma de revogação. Não foi possível atender integralmente: a base legal (consentimento, art. 11, I, ou tutela da saúde, art. 11, II, "f", da LGPD) depende da FBr, como controladora, e ficou registrada como pendência; até lá, o sistema adota o cenário mais restritivo (consentimento revogável). Os demais direitos do art. 18 foram declarados fora do escopo atual, atendidos pelo canal institucional da FBr, até que a FBr indique o contrário. |

### Continuidade de Casos entre Semestres (CP13)

| Requisito | Tipo apontado | Decisão | Justificativa e alteração realizada |
| --------- | ------------- | ------- | ----------------------------------- |
| RF58      | Ambiguidade   | Aceito  | O marco temporal passou a ser definido por datas de início do planejamento e de encerramento configuradas pela coordenação para cada semestre; também foi declarada a marcação do desligamento futuro do estagiário. |
| RF59      | Incompletude  | Aceito  | Foi declarado o fluxo de correção: somente a coordenação pode corrigir, com motivo, versionamento e tratamento explícito dos efeitos sobre transferências pendentes ou já efetivadas. |
| RF60      | Ambiguidade   | Aceito  | A transferência passou a depender de confirmação explícita da coordenação na data de encerramento ou depois dela; a passagem da data, sozinha, não altera o responsável. |

### Acessibilidade e Usabilidade (CP14)

| Requisito | Tipo apontado | Decisão       | Justificativa e alteração realizada |
| --------- | ------------- | ------------- | ----------------------------------- |
| RF61      | OK            | Não aplicável | Nenhum problema identificado. |
| RF62      | OK            | Não aplicável | Nenhum problema identificado. |

## Requisitos não funcionais

### Inscrição on-line (CP1)

| Requisito | Tipo apontado       | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------- | ------------- | ----------------------------------- |
| RNF1      | OK                  | Não aplicável | Nenhum problema identificado. A verificação foi apenas alinhada aos novos campos de contato do RF1. |
| RNF2      | Redundância parcial | Aceito        | A regra sobre o conteúdo permitido no comprovante permaneceu somente no RF2. O RNF2 passou a conter apenas as proteções adicionais contra exposição de dados clínicos no endereço eletrônico e nas mensagens públicas. |

### Triagem e Sinalização de Casos (CP2)

| Requisito | Tipo apontado       | Decisão | Justificativa e alteração realizada |
| --------- | ------------------- | ------- | ----------------------------------- |
| RNF3      | Clareza             | Aceito  | Foram definidos supervisor e coordenação como perfis de triagem e incluídos testes de acesso negado para secretaria, estagiário e usuário externo. |
| RNF4      | Verificabilidade    | Aceito  | A origem da sinalização passou a incluir versão, vigência, aprovador e histórico de publicação da regra, com teste de troca de versão e de ausência de regra vigente. |
| RNF5      | Redundância parcial | Aceito  | Os perfis e dados da decisão ficaram somente no RF6. O RNF5 passou a tratar exclusivamente de integridade, imutabilidade, encadeamento cronológico e reconstrução da trilha de auditoria. |

### Fila de Espera e Consulta de Posição (CP3)

| Requisito | Tipo apontado    | Decisão | Justificativa e alteração realizada |
| --------- | ---------------- | ------- | ----------------------------------- |
| RNF6      | Incompletude     | Aceito  | Foram definidos código de 6 dígitos, validade de 10 minutos, uso único, 5 tentativas, reenvio após 60 segundos, invalidação do código anterior, limite de 3 envios por identificador em 60 minutos e bloqueio de 60 minutos, alinhados ao RF52. |
| RNF7      | Verificabilidade | Aceito  | Foram definidos público-alvo, teste de compreensão sem ajuda, amostra mínima de 10 participantes e taxa mínima de 90% de respostas corretas sobre variação da posição e ausência de garantia de data. |
| RNF8      | Lacuna           | Aceito  | Foram definidos autoria, data/hora, histórico de publicação, permissão exclusiva da coordenação e teste negativo de publicação por perfil não autorizado. |

### Agendamento, Confirmação e Remarcação (CP4)

| Requisito | Tipo apontado       | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------- | ------------- | ----------------------------------- |
| RNF9      | OK                  | Não aplicável | Nenhum problema identificado. |
| RNF10     | Redundância parcial | Aceito        | A auditoria das operações sobre a sessão foi centralizada no RNF10, com uma tabela dos dados registrados em cada operação (agendamento, remarcação, aprovação de exceção, confirmação, cancelamento e ausência do estagiário). Os RF10, RF12, RF14, RF15 e RF16 deixaram de repetir essas regras e passaram a referenciar o RNF10; nos RFs ficaram apenas os dados de negócio (motivo, justificativa, classificação). |
| RNF11     | Verificabilidade    | Aceito        | Foram definidos o que conta como entrega (aceite pelo provedor), a fórmula e a janela (mês civil, por canal), o número de novas tentativas, as falhas externas excluídas do cálculo (contato inválido e indisponibilidade registrada do provedor), os responsáveis por cada tipo de falha, a sinalização à secretaria e uma amostra mínima de teste (200 lembretes por canal). |
| RNF12     | Verificabilidade    | Aceito        | "Condições normais de uso" foi substituído por um cenário de referência: 30 usuários simultâneos por 10 minutos, massa de dados de dois semestres (cerca de 360 inscrições, 200 pacientes e 4.000 sessões), ambiente de homologação igual ao servidor de produção e medição no servidor, sem a rede do usuário. A carga de 30 usuários é estimativa da equipe e será validada com a FBr. |
| RNF13     | Redundância         | Aceito        | A regra de quem acessa cada agenda ficou só no RF11. O RNF13 passou a tratar de uma propriedade diferente, a minimização de dados: a agenda expõe apenas nome, data, horário e status, sem contato, CPF, queixa, prioridade ou evolução, e a restrição do RF11 também vale para requisições feitas diretamente ao servidor. |
| RNF14     | Verificabilidade    | Aceito        | Foram definidos o horário comercial, a janela de apuração (mês civil), a fórmula com exemplo (132 minutos em um mês de 22 dias úteis), o que conta como minuto indisponível e as manutenções programadas excluídas (fora do horário comercial, ou comunicadas com 48 horas de antecedência e limitadas a 4 horas por mês). |
| RNF15     | Incompletude        | Aceito        | Foram definidas as proteções do link de confirmação: token aleatório de pelo menos 128 bits sem dados do paciente no endereço, validade até o fim do prazo de confirmação, invalidação por remarcação ou cancelamento, uso único, comportamento após expiração ou reutilização, dados mínimos exibidos e os testes de segurança correspondentes. |

### Distribuição de Casos entre Supervisores e Estagiários (CP5)

| Requisito | Tipo apontado          | Decisão       | Justificativa e alteração realizada |
| --------- | ----------------------- | ------------- | ----------------------------------- |
| RNF16     | Inconsistência          | Aceito        | A regra genérica ("coordenação e supervisores autorizados podem distribuir, vincular e transferir casos") foi substituída por uma matriz coerente com cada RF: distribuição exclusiva da coordenação (RF20), vínculo exclusivo do supervisor do caso (RF21) e transferência restrita por perfil (RF25) — supervisor só transfere para estagiário sob sua própria supervisão; troca de supervisor é exclusiva da coordenação. |
| RNF17     | Verificabilidade        | Aceito        | Foi acrescentada uma matriz perfil × campo (secretaria, estagiário, supervisor e coordenação) com os campos exatos exibidos em cada tela, substituindo "apenas os dados necessários a cada perfil". |
| RNF18     | OK                      | Não aplicável | Nenhum problema identificado. |
| RNF19     | Conflito                | Aceito        | A regra foi ajustada para admitir o estado transitório "aguardando vínculo de estagiário", já que o RF20 distribui o caso a um supervisor antes de o RF21 vincular o estagiário; a proibição passou a valer apenas para a ausência de supervisor após a distribuição e para dois responsáveis principais vigentes ao mesmo tempo. |
| RNF20     | OK                      | Não aplicável | Nenhum problema identificado. |
| RNF21     | Verificabilidade        | Aceito        | A meta de 3 segundos foi incorporada ao enunciado (antes só constava no método de verificação), e "condições normais de uso" foi substituído pelo mesmo cenário de referência do RNF12 (30 usuários simultâneos, massa de dois semestres, ambiente de homologação). |
| RNF22     | Verificabilidade        | Aceito        | Foram definidos a amostra mínima (5 participantes por perfil) e o percentual mínimo de conclusão sem auxílio (90%) para o teste de usabilidade "sem treinamento prévio". Em 12/11/2026, a meta foi revista para o teste com os usuários reais disponíveis na clínica, aprovado pela coordenação da FBr, mais o e2e das 3 interações ([registro do teste](../historico/unidade-3/reunioes.md#registro-do-teste-de-usabilidade-rnf22)). |
| RNF23     | Classificação incorreta | Aceito        | O requisito duplicava, como "manutenibilidade", a funcionalidade administrativa já declarada no RF19. A regra de negócio permaneceu apenas no RF19, e o RNF23 foi reformulado como "Modificabilidade do cadastro de áreas de especialidade": uma meta técnica verificável (armazenamento como dado configurável, sem exigir alteração de código ou novo deploy). |
| RNF24     | OK                      | Não aplicável | Nenhum problema identificado. |

### Prontuário Eletrônico (CP6)

| Requisito | Tipo apontado       | Decisão | Justificativa e alteração realizada |
| --------- | ------------------- | ------- | ----------------------------------- |
| RNF25     | Redundância parcial | Aceito  | A declaração dos perfis autorizados ficou somente no RF55. O RNF25 passou a tratar exclusivamente da não exposição de conteúdo ou da existência de seções clínicas em interface, URLs, notificações, mensagens e respostas negadas do servidor. |

### Registro de Evolução por Sessão (CP7)

| Requisito | Tipo apontado       | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------- | ------------- | ----------------------------------- |
| RNF26     | Redundância parcial | Aceito        | A declaração dos perfis autorizados ficou somente no RF55. O RNF26 passou a tratar exclusivamente da não exposição do original, das correções, dos complementos ou de sua existência em respostas negadas. |
| RNF27     | OK                  | Não aplicável | Nenhum problema identificado. A abrangência já contempla correções e complementos. |
| RNF28     | Inconsistência      | Aceito        | O RNF28 já exigia motivo em toda correção; o RF29 foi alinhado para adotar a mesma regra. |
| RNF29     | Verificabilidade    | Aceito        | Foram definidos carga de 30 usuários simultâneos por 10 minutos, massa de 4.000 sessões/evoluções, proporção de correções e complementos, rede mínima, infraestrutura de homologação equivalente à produção e medição separada do percentil 95. |
| RNF30     | Verificabilidade    | Aceito        | Foram definidos limite de 3 minutos, no máximo 6 interações, teste com pelo menos 10 estagiários e taxa mínima de 90% de sucesso na primeira tentativa sem ajuda. |

### Geração do Relatório Final de Evolução (CP8)

| Requisito | Tipo apontado | Decisão | Justificativa e alteração realizada |
| --------- | ------------- | ------- | ----------------------------------- |
| RNF31     | Incompletude  | Aceito  | Foram definidos versionamento de submissões, devoluções e aprovações, impressão exclusiva da versão aprovada, ausência de download/e-mail ao paciente e confirmação da assinatura manuscrita na entrega. |

### Controle de Assiduidade e Alertas (CP9)

| Requisito | Tipo apontado    | Decisão       | Justificativa e alteração realizada |
| --------- | ---------------- | ------------- | ----------------------------------- |
| RNF32     | Inconsistência   | Aceito        | Alinhado à regra final do RF35: contagem de faltas no ciclo, consecutivas ou não, originada pela falta registrada (RF34) e pelo cancelamento fora do prazo (RF15). |
| RNF33     | Incompletude     | Aceito        | O alerta passou a exigir ícone e o texto "Limite de faltas atingido" além da cor, com anúncio por leitor de tela, em conformidade com o critério 1.4.1 da WCAG 2.2 e o RNF56; a verificação inclui exibição em escala de cinza e inspeção automatizada. |
| RNF34     | Verificabilidade | Aceito        | "Imediatamente" foi substituído por um limite mensurável: até 5 segundos após a confirmação do desligamento, no cenário de carga do RNF12, verificado por 20 medições automatizadas. |
| RNF35     | OK               | Não aplicável | Nenhum problema identificado. A abrangência foi estendida aos novos RF40, RF63 e RF64 (ver ajustes de consistência). |

### Registros Administrativos do Atendimento (CP10)

| Requisito | Tipo apontado           | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------------ | ------------- | ----------------------------------- |
| RNF36     | Incompletude             | Aceito        | Não havia procedimento para corrigir um pagamento registrado com valor, data ou forma incorretos, já que os registros não podem ser apagados nem sobrescritos. A correção versionada (motivo, autor, data e preservação do registro anterior) foi incorporada ao RF41, sem necessidade de uma feature nova, e o RNF36 passou a exigir também a auditoria dessa correção e da alteração do parâmetro de valor (RF41) |
| RNF37     | Verificabilidade         | Aceito        | "Conteúdo mínimo aprovado pela FBr" foi substituído pela enumeração exata dos campos permitidos (nome do paciente, data, horário, nome do estagiário, assinatura, carimbo e CRP do psicólogo), com o modelo institucional tratado como versão vigente mantida pela coordenação. |
| RNF38     | Clareza                  | Aceito        | Os perfis autorizados foram enumerados (secretaria autenticada institucionalmente; paciente/responsável com identidade verificada pelo RF52), distinguindo explicitamente autenticação institucional de verificação do paciente, e excluindo estagiário e supervisor. |
| RNF39     | Redundância              | Aceito        | A auditoria de emissão e reemissão, antes repetida no RF45 e no RF46, foi centralizada no RNF39 (usuário, data/hora, sessão, paciente, tipo de operação e tentativas negadas); os RF45 e RF46 passaram a apenas referenciá-lo. |
| RNF40     | Verificabilidade         | Aceito        | "Condições normais de uso" foi substituído pelo mesmo cenário de referência do RNF12 (30 usuários simultâneos, ambiente de homologação, medição no servidor). |
| RNF41     | Verificabilidade         | Aceito        | Foram definidos a amostra mínima (5 participantes por público) e o percentual mínimo de conclusão sem auxílio (90%) para o teste de usabilidade da emissão. |
| RNF42     | Classificação incorreta | Aceito        | O conteúdo tratava de formato, compatibilidade e usabilidade do documento, não de portabilidade do software entre ambientes; foi retitulado ("Formato e compatibilidade do documento") e reclassificado como compatibilidade e restrição de produto. |
| RNF43     | Escopo amplo             | Aceito        | O requisito reunia, sob um único critério, a acessibilidade da tela de emissão e a do documento gerado, que têm técnicas de verificação diferentes. O escopo foi restrito à tela de emissão e à de listagem de sessões (RF44); a acessibilidade do documento gerado (PDF) fica pendente de um requisito próprio, a definir com a equipe. |
| RNF44     | OK                       | Não aplicável | Nenhum problema identificado. O requisito já havia recebido, na correção do RF47 (ver seção de requisitos funcionais), uma cláusula adicional sobre a coerência entre reemissão e verificação pública quando o registro de origem é corrigido (ver ajustes de consistência). |
| RNF45     | Verificabilidade         | Aceito        | "Dados mínimos definidos com a FBr" foi substituído pela enumeração exata do retorno para os três estados do código de verificação — válido, inválido e revogado —, com a mesma terminologia agora usada no RF47. |

### Indicadores e Relatórios Institucionais (CP11)

| Requisito | Tipo apontado | Decisão       | Justificativa e alteração realizada |
| --------- | ------------- | ------------- | ----------------------------------- |
| RNF46     | OK            | Não aplicável | Nenhum problema identificado. |
| RNF47     | OK            | Não aplicável | Nenhum problema identificado. O texto foi ajustado à nova divisão entre RF48 e RF49 (ver ajustes de consistência). |
| RNF48     | OK            | Não aplicável | Nenhum problema identificado. O texto foi ajustado à nova divisão entre RF48 e RF49 (ver ajustes de consistência). |

### Segurança, Sigilo e Controle de Acesso (CP12)

| Requisito | Tipo apontado    | Decisão       | Justificativa e alteração realizada |
| --------- | ---------------- | ------------- | ----------------------------------- |
| RNF49     | OK               | Não aplicável | Nenhum problema identificado. |
| RNF50     | OK               | Não aplicável | Nenhum problema identificado. |
| RNF51     | Incompletude     | Aceito        | A criptografia em repouso passou a abranger todos os dados pessoais sensíveis (dados de saúde) tratados pelo sistema: queixa, histórico e urgência da inscrição, sinalizações e prioridade da triagem, evoluções e relatório final. Foi definida a gestão das chaves: armazenamento fora do banco e do repositório, acesso restrito ao responsável técnico, rotação anual ou imediata em caso de suspeita, com registro. |
| RNF52     | Verificabilidade | Aceito        | O prazo de 5 anos deixou de depender de confirmação: é o mínimo normativo de guarda do registro documental do serviço psicológico (Resolução CFP nº 1/2009, art. 4º, § 1º). A FBr pode apenas ampliá-lo, o que não afeta a verificação do mínimo. |
| RNF53     | Lacuna           | Aceito        | Foi acrescentado o tempo máximo de recuperação: até 8 horas da detecção da falha até o serviço voltar a operar com os dados da última cópia, verificado por teste de restauração cronometrado a cada semestre, com procedimento documentado. |

### Continuidade de Casos entre Semestres (CP13)

| Requisito | Tipo apontado | Decisão       | Justificativa e alteração realizada |
| --------- | ------------- | ------------- | ----------------------------------- |
| RNF54     | Incompletude  | Aceito        | Foi definido prazo mínimo de guarda de 5 anos após o encerramento do caso ou a última decisão, destinação somente com autorização da pessoa psicóloga responsável técnica, bloqueio por obrigação de guarda adicional e auditoria da eliminação ou anonimização. |
| RNF55     | OK            | Não aplicável | Nenhum problema identificado. A integridade já abrange sessões, evoluções, correções, complementos, relatórios, decisões, transferências e vínculos anteriores. |

### Acessibilidade e Usabilidade (CP14)

| Requisito | Tipo apontado       | Decisão       | Justificativa e alteração realizada |
| --------- | ------------------- | ------------- | ----------------------------------- |
| RNF56     | OK                  | Não aplicável | Nenhum problema identificado. |
| RNF57     | Redundância         | Aceito        | A operação por teclado e o foco visível foram reconhecidos como parte do RNF56 (critérios 2.1.1 e 2.4.7). O RNF57 passou a definir uma exigência adicional, "Aparência reforçada do indicador de foco", seguindo o critério 2.4.13 (nível AAA): contorno equivalente a 2 pixels e contraste de 3:1, também no alto contraste e nos três tamanhos de texto. A exigência se justifica pelo paciente com baixa visão já atendido pela clínica. |
| RNF58     | Redundância parcial | Aceito        | O refluxo em 320 pixels foi reconhecido como parte do RNF56 (critério 1.4.10), e o RNF58 passou a tratar apenas da extensão responsiva até 1920 pixels, com as larguras de verificação definidas. |

## Ajustes de consistência decorrentes

As correções acima exigiram ajustes em requisitos que não tinham apontamento, para manter o conjunto coerente:

- **RF14 e RF34:** a ausência de confirmação de presença passou a apenas sinalizar a sessão para a secretaria, sem gerar falta; o critério do RF34 deixou de usar "confirmação de comparecimento", que se confundia com a confirmação do RF14.
- **RF10, RF14 e RF16:** passaram a referenciar o RNF10 (auditoria) e, no caso do RF14, o RNF15 (proteção do link de confirmação).
- **RF37:** a referência à "liberação imediata" passou a apontar para o limite de 5 segundos do RNF34.
- **RF38:** a reversão de um desligamento cuja vaga ainda não foi realocada passou a restaurar o vínculo com o estagiário e a indicar o reagendamento das sessões canceladas, coerente com o novo RF37.
- **RF39:** a referência à sinalização de reprovação passou a apontar para o RF63.
- **RNF35:** a restrição de visibilidade foi estendida à contagem (RF40), à sinalização (RF63) e à decisão (RF64).
- **RNF47 e RNF48:** alinhados à separação entre a consulta em tela (RF48) e a exportação em PDF (RF49).
- **RF6 (CP2):** passou a permitir o registro, opcional, da área de especialidade clínica exigida pelo caso, consumida pela distribuição (RF20, CP5); o modelo de domínio da CP2 foi atualizado.
- **RNF45 e RF47:** enumeração de dados unificada e terminologia alinhada (código válido/inválido/revogado) entre os dois requisitos.
- **RF19:** passou a referenciar o RNF23 (modificabilidade) na rastreabilidade, após a reformulação deste último.
- **RF45 e RF46:** deixaram de descrever a auditoria de emissão e reemissão diretamente, passando a referenciar o RNF39, que centraliza essa regra.

## Pendências de validação com a FBr

As decisões já tomadas com a FBr estão no [Registro de Decisões com a FBr](decisoes-fbr.md). Esta lista guarda só o que ainda está aberto, com o valor padrão adotado até a resposta. Na reunião de 23/10/2026 foram resolvidas as pendências da carga de referência (DF22), das regras de distribuição da CP5 (DF16, DF17, DF26 e DF27), do conteúdo da evolução (DF23), do prazo de triagem (DF19), da maior parte dos parâmetros de agendamento (DF18, DF20 e DF21) e da volta à fila de quem perde a vaga por falta de pagamento (DF33). Em 30/10/2026, as respostas da FBr resolveram o fluxo da alta (DF34), a reabertura de caso (DF35), a revisão e a entrega do relatório final (DF36), o modelo da anamnese (DF37), o conteúdo da evolução (DF38) e quem registra o aceite (DF39). Em 31/10/2026, resolveram a consulta da fila e da declaração só por e-mail, sem serviço pago de mensagens (DF40), o modelo do contrato terapêutico (DF41), o do relatório entregue ao paciente (DF42), os dados da ficha de identificação na inscrição (DF43), quem redige o termo de consentimento (DF44), o prazo de confirmação de presença (DF45) e quem cuida das cópias de segurança (DF46). Em 06/11/2026, a reunião de validação do Ciclo 3 decidiu o CPF do responsável obrigatório para menor (DF47), o fim da escolha do canal de contato, com o e-mail e o celular obrigatórios (DF48), e os horários de 10 em 10 minutos no agendamento (DF49). Na mesma data, a equipe deu por resolvidas, com o que a FBr já tinha decidido, as regras de desmarcação e de faltas (vale a DF20, mais recente que o contrato), a versão da ficha de evolução (vale a enviada em 30/10, DF38) e o lembrete de sessão (o RF13 continua fora do MVP). Em 11/11/2026, as respostas da FBr por WhatsApp resolveram a transferência para um supervisor no limite de casos ([DF50](decisoes-fbr.md#df50)), o contato de emergência obrigatório ([DF51](decisoes-fbr.md#df51)), a leitura do motivo da justificativa de falta ([DF52](decisoes-fbr.md#df52)), quem avisa o paciente desligado ([DF53](decisoes-fbr.md#df53)) e o prazo do relatório final e da reprovação do estagiário ([DF54](decisoes-fbr.md#df54)). Em 25/11/2026, as respostas de Robson Araújo às dúvidas do e-mail de 14/11 e aos pontos da capa dos protótipos do Ciclo 6 resolveram o contato de emergência ([DF64](decisoes-fbr.md#df64)), o prazo de correção da evolução pelo supervisor ([DF66](decisoes-fbr.md#df66)), a correção da anamnese e do contrato, que passa a ser o RF70, fora do MVP ([DF67](decisoes-fbr.md#df67)), e a falta do estagiário registrada por engano ([DF69](decisoes-fbr.md#df69)). As mesmas respostas resolveram a situação mostrada na consulta da fila ([DF65](decisoes-fbr.md#df65)), o modelo da declaração de comparecimento ([DF70](decisoes-fbr.md#df70)), o CRP no carimbo ([DF71](decisoes-fbr.md#df71)) e o registro da autorização de menores ([DF72](decisoes-fbr.md#df72)). O complemento pelo supervisor ficou como leitura da equipe, ainda por confirmar (abaixo). O registro das respostas está no [histórico de reuniões](../historico/unidade-4/reunioes.md#respostas-da-fbr-as-duvidas-pendentes-2511).

- Revisão do termo de consentimento para tratamento de dados (RF57): a FBr não tinha termo, e a equipe redige o modelo, com a finalidade, o prazo de guarda e como revogar, para a FBr revisar (DF44). Padrão adotado até a resposta: a feature é construída com essa versão provisória, e o sistema só passa a ser usado com pacientes reais depois da versão aprovada. Em 11/11/2026, Robson Araújo pediu que o Jurídico da FBr revise o termo antes da aprovação, e a equipe perguntou quem o encaminha. Em 25/11/2026, ele indicou o Termo de Consentimento Livre e Esclarecido do contrato terapêutico, que trata do uso dos dados em pesquisa ([DF63](decisoes-fbr.md#df63)), mas não disse quem do Jurídico revisa o termo do uso dos dados na inscrição. Às 17h10, a equipe mandou o termo da inscrição para revisão, com os cinco pontos que dependem da FBr: a aprovação do texto, a base legal, o e-mail para os pedidos sobre dados, os dados da FBr e o prazo das inscrições não atendidas. O termo 0.1 ainda lista o grau de parentesco entre os dados obrigatórios do contato de emergência, que é opcional ([DF64](decisoes-fbr.md#df64)); a próxima versão corrige isso. **Atualização em 30/11/2026:** resolvido pela [DF79](decisoes-fbr.md#df79). A FBr adotou a versão 1.0, com os cinco pontos respondidos e o grau de parentesco opcional, e o Jurídico da UP10 revisa o texto em paralelo; ajustes entram como versão 1.1.
- Canal de atendimento dos direitos do titular (RF57). A base legal foi respondida na validação final de 27/11/2026: o consentimento do paciente e a tutela da saúde ([DF74](decisoes-fbr.md#df74)). O canal continua com o Jurídico da FBr, junto com o texto do termo, pedido até 30/11/2026. **Atualização em 30/11/2026:** o canal é a secretaria da Clínica Escola ou o e-mail suporte@fbr.edu.br, com resposta em até 15 dias, e o encarregado é Thiago Cardoso Viana ([DF79](decisoes-fbr.md#df79)).
- Base normativa da restrição ao atendimento psicológico remoto no estágio supervisionado (norma do CFP/CRP-DF ou regulamento de estágio da FBr). A Clínica Escola confirmou que as sessões são presenciais; falta a referência formal ([Cenário Atual, identificação do problema](../produto/cenario-atual.md#14-identificacao-da-oportunidade-ou-problema)).
- Campos obrigatórios do contrato terapêutico, do registro de evolução e dos dados da ficha de identificação coletados na inscrição (RF69, RF28 e RF1): as fichas da FBr não indicam quais são. Na anamnese, a Clínica Escola confirmou que só a queixa principal é obrigatória ([DF61](decisoes-fbr.md#df61)). Padrão adotado até a resposta: na evolução, todos os campos, menos intervenções e encaminhamentos; na inscrição, os dados da ficha de identificação são opcionais (DF43); e, no contrato terapêutico, a confirmação de que a via assinada está guardada na clínica (DF41).
- Sessão para avaliar o registro de evolução com estagiários e supervisores, que serve também à prova de tarefa do [RNF30](nao-funcionais.md#rnf30). A FBr aceitou em 30/10/2026; faltam os participantes e a data.
- Contato de e-mail da coordenação exibido nas telas de erro de acesso (por exemplo, convite vencido do RF53). Padrão adotado até a resposta: texto genérico orientando procurar a coordenação.
- Limite de 1.000 caracteres por campo de texto da anamnese e da evolução (RF69, RF28), que os requisitos não definem. Padrão adotado até a resposta: até 1.000 caracteres por campo; essa regra é uma proposta da equipe.
- Tempo de exibição do aviso de fechamento avaliativo para o supervisor (RF28): o aviso aparece na 10ª, 20ª etc. sessão realizada do ciclo, mas o RF28 não diz até quando continua visível. Levantada na inspeção de design de 08/11/2026. Padrão adotado até a resposta: o aviso continua no prontuário até a próxima sessão realizada do ciclo; o registro do fechamento depende do relatório final (RF33, Ciclo 6).
- Histórico de mudanças da fila de espera (RF7): o protótipo da fila mostra as mudanças de posição de cada inscrito e o registro das tentativas de acesso negadas, mas a fila é calculada a cada consulta e não guarda as posições anteriores. Padrão adotado até a resposta: a fila mostra só a ordem atual, e o histórico preservado é o das decisões de prioridade (RF6).
- Dificuldade de navegação do supervisor no teste de usabilidade de 12/11/2026 ([RNF22](nao-funcionais.md#rnf22)): a FBr não disse em qual tela nem em qual passo ela apareceu. A equipe vai perguntar, para tratar como melhoria. Padrão adotado até a resposta: os fluxos do supervisor (Meus casos, vínculo e agenda) são revistos na inspeção das features do Ciclo 5, com atenção aos rótulos e aos caminhos.
- Próxima data de atendimento no cancelamento por ausência do estagiário (RF17): ao validar o Ciclo 5 em 16/11/2026 ([DF59](decisoes-fbr.md#df59)), Robson Araújo pediu que a próxima data de atendimento já seja apontada no cancelamento. A equipe perguntou se seria uma sugestão, a partir dos horários livres do estagiário, que o paciente aceita ou não, e se a secretaria pode mudar o dia e o horário. Padrão adotado até a resposta: o RF17 segue o protótipo, e o aviso diz que a secretaria entra em contato para marcar outro horário; a sugestão da próxima data é tratada depois do MVP, junto com o reagendamento (RF12, fora do MVP), como proposta da equipe para não atrasar a construção.
- Complemento e correção da evolução pelo supervisor (RF29 e RF30): perguntado se o supervisor registra o complemento e se há prazo, Robson Araújo respondeu em 25/11/2026 que "os supervisores devem poder corrigir a qualquer momento". Na mesma mensagem, ele confirmou que, na correção, o supervisor tem a mesma data-limite do estagiário ([DF66](decisoes-fbr.md#df66)). A equipe entendeu que o "a qualquer momento" vale para o complemento e perguntou de novo no grupo, às 15h50, ainda sem resposta. Padrão adotado até a confirmação: o supervisor do caso complementa a evolução sem prazo, e a correção segue a data-limite do semestre.
- Validação com pacientes e responsáveis por menores (RF1, RF2, RF8 e RF14): a validação feita até aqui foi com a coordenação, a equipe técnica, os supervisores e os estagiários; o contato com os pacientes passa pela clínica, por causa do sigilo e da LGPD. A equipe perguntou se a secretaria pode aplicar o roteiro da inscrição e da confirmação de presença com voluntários, sem dados reais. Em 25/11/2026, Robson Araújo respondeu que a monitora olhou, mas não soube usar o sistema; às 15h50 do mesmo dia, a equipe mandou no grupo um passo a passo em PDF para o teste no ambiente de validação. Padrão adotado até o teste: as telas públicas são validadas pela FBr e pelo teste de acessibilidade automático (RNF56 a RNF58).
- Ações administrativas no registro de acessos (RF56): na validação final de 27/11/2026, ao pedir que cada linha diga o que foi acessado ou feito, Thiago Viana citou como exemplos o prontuário, as sessões e o aceite no pagamento. O registro do RF56 é o dos acessos ao prontuário (RNF52), e cada linha passou a dizer o que foi aberto ou feito. O pagamento da contribuição não é acesso ao prontuário: ele fica na auditoria geral (RNF10) e no histórico do próprio pagamento, com quem registrou ou corrigiu e quando, que a coordenação consulta no [RF41](funcionais.md#rf41). Padrão adotado até a resposta: o RF56 mostra só os acessos ao prontuário, e o pagamento é acompanhado pelo histórico do RF41. A equipe vai confirmar com a FBr se isso atende ou se ela quer ver as ações administrativas na mesma tela.
- Entrega da declaração de comparecimento pedida pelo paciente ou pelo responsável na página de declarações (RF45, issue #342): a folha só vale com a assinatura e o carimbo do psicólogo responsável, feitos à mão ([DF71](decisoes-fbr.md#df71)), mas o RF45 também permite o pedido pelo próprio paciente. Falta a FBr dizer se a via impressa pelo paciente pode ser levada à secretaria para a assinatura e o carimbo, ou se a secretaria sempre emite e imprime a via no atendimento presencial. Padrão adotado até a resposta: as duas formas são aceitas, e a entrega é sempre presencial, na secretaria, com a via assinada e carimbada. A declaração digital com QR Code, pedida na validação final de 27/11/2026, fica para depois da entrega e, se aprovada, muda esta jornada.
- Local das cópias de segurança fora do servidor e quem cuida delas ([RNF53](nao-funcionais.md#rnf53)): em 25/11/2026, Robson Araújo respondeu que não sabe. A pergunta vai para Thiago Viana, da infraestrutura da FBr. Padrão adotado até a resposta: a FBr escolhe o destino e cuida das cópias ([DF46](decisoes-fbr.md#df46)), e a equipe deixa pronta a [cópia cifrada e a restauração](../construcao/copia-de-seguranca.md).
- Declaração de comparecimento digital, com QR Code de validação (RF45, [DF78](decisoes-fbr.md#df78)): pedida na validação final de 27/11/2026, para depois da entrega. Thiago Viana vai confirmar com Robson Araújo se o formato é aceito; o relatório final continua impresso.
- Inscrição feita pela recepção enquanto o RF3 não existe ([DF13](decisoes-fbr.md#df13)): duas propostas da equipe, levantadas na revisão dos limites do MVP em 26/11/2026 ([Limites do MVP](../produto/solucao-proposta.md#limites-do-mvp)). (a) A secretaria lê o termo de consentimento ([RF57](funcionais.md#rf57)) com a pessoa antes do aceite, que é da pessoa. (b) Quem não tem nenhum e-mail não consegue concluir a inscrição, porque a [DF48](decisoes-fbr.md#df48) torna o e-mail obrigatório. Padrão adotado até a resposta: o formulário continua exigindo o e-mail, e a recepção orienta a pessoa a informar um e-mail que consiga abrir.
- Limite de uma remarcação a pedido do paciente por ciclo enquanto o RF12 não existe: o sistema não controla esse limite, porque a remarcação é feita cancelando e agendando de novo ([DF10](decisoes-fbr.md#df10)). Proposta da equipe, levantada em 26/11/2026 ([Limites do MVP](../produto/solucao-proposta.md#limites-do-mvp)): a secretaria acompanha o limite e leva à coordenação o pedido de uma segunda remarcação. Padrão adotado até a resposta: essa proposta.

### Propostas da equipe nos requisitos vigentes { #propostas-da-equipe-nos-requisitos-vigentes }

Algumas regras dos requisitos vigentes são propostas da equipe, adotadas enquanto a FBr não responde. A tabela mostra, para cada uma, de onde ela veio, se ela impede a construção da feature e o que muda se a FBr decidir outra coisa. Quando a FBr responde, a regra sai daqui e a resposta entra no [Registro de Decisões com a FBr](decisoes-fbr.md), como Origem do requisito.

| Requisito | Regra adotada até a resposta | De onde veio | Impede a construção? | Se a FBr decidir outra coisa |
| --- | --- | --- | --- | --- |
| [RF28](funcionais.md#rf28) | São obrigatórios humor e aparência, conteúdo trabalhado, técnicas utilizadas e plano para a próxima sessão; intervenções e encaminhamentos pode ficar em branco | A ficha "Registro de evolução" ([DF38](decisoes-fbr.md#df38)) não indica quais campos são obrigatórios | Não. Entrou como ressalva no DoR, e a feature foi construída com essa regra e aceita pela FBr | Muda só a validação dos campos e as mensagens; as evoluções já registradas continuam válidas |
| [RF28](funcionais.md#rf28), [RF30](funcionais.md#rf30) e [RF69](funcionais.md#rf69) | Até 1.000 caracteres por campo da evolução, do complemento e da anamnese | Nenhuma ficha da clínica define limite | Não. Ressalva do DoR | Muda o limite e a mensagem. Com um limite maior, nada já registrado muda; com um menor, ele vale só para os registros novos |
| [RF69](funcionais.md#rf69) | Para registrar o contrato, o estagiário confirma que a via assinada está guardada na clínica | O "Contrato de Prestação de Serviço" ([DF41](decisoes-fbr.md#df41)) não diz como a guarda é registrada | Não. Ressalva do DoR | A confirmação passa a opcional; os contratos já registrados mantêm a confirmação |
| [RF69](funcionais.md#rf69) | As regras de desmarcação e de faltas do contrato divergem das validadas no protótipo; valem as da [DF20](decisoes-fbr.md#df20): cancelamento até 1 hora antes e desligamento com 2 faltas no ciclo | O contrato ([DF41](decisoes-fbr.md#df41)), recebido depois da validação do protótipo ([DF20](decisoes-fbr.md#df20)) | Não. O sistema segue a DF20 | Mudam a antecedência do cancelamento ([RF15](funcionais.md#rf15)) e o limite de faltas ([RF35](funcionais.md#rf35) e [RF37](funcionais.md#rf37)) |
| [RF30](funcionais.md#rf30) | O supervisor do caso registra complemento a qualquer momento, sem prazo | A FBr respondeu que "os supervisores devem poder corrigir a qualquer momento", e a equipe entendeu a resposta como válida para o complemento ([DF68](decisoes-fbr.md#df68)) | Não. O código já segue a regra | O complemento do supervisor passa a ter prazo, como a correção ([RF29](funcionais.md#rf29)) |

Já foram respondidas pela FBr, e por isso não estão na tabela:

- o prazo de correção do supervisor ([RF29](funcionais.md#rf29)), o mesmo do estagiário, confirmado em 25/11/2026 ([DF66](decisoes-fbr.md#df66));
- a obrigatoriedade da anamnese ([RF69](funcionais.md#rf69)), em que só a queixa principal é obrigatória ([DF61](decisoes-fbr.md#df61)).

O que foi tirado de cada documento da clínica, e o que cada um deixou em aberto, está em [Execução do processo](../visao-geral/execucao-do-processo.md#documentos-analisados).

