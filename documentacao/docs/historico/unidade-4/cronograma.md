---
render_macros: true
---

# Cronograma e Entregas da Unidade 4

A Unidade 4 vai de **18/11/2026 a 10/12/2026**. Ela segue a abordagem ágil e o processo Feature-Driven Development (FDD) das unidades anteriores, com um último ciclo de construção, o Ciclo 6 ({{ ciclos[6].periodo }}), e a entrega final.

## Ciclo 6 — Conclusão da construção do MVP { #ciclo-6 }

O previsto e o realizado de cada marco do FDD no Ciclo 6 estão em [Ciclo 6, marco a marco](../../visao-geral/cronograma.md#ciclo-6-marco-a-marco), no Cronograma geral. As datas até a apresentação estão em [Entrega final](../../construcao/entrega-final.md#datas).

| Período | Fase / Processo FDD | Atividades | Atividade de ER / Resultado | Entregáveis |
| --- | --- | --- | --- | --- |
| 16/11 a 17/11 | Planejar por Feature (DoR) | Pré-avaliação do DoR das {{ ciclos[6].features }} features, com os critérios que faltavam nos requisitos e as pendências novas com a FBr. | Verificação (checklist do DoR) e organização e atualização. | Issues das features do Ciclo 6, com o DoR |
| 16/11 a 24/11 | Projetar por Feature | Projeto e protótipos das features do ciclo, enviados à FBr, e inspeções de design com o Líder e o revisor de cada feature. | Representação (projeto e protótipos) e verificação (inspeção de design). | [Projeto das features](../../construcao/projeto-features.md) e [Protótipos](../../construcao/prototipos.md) |
| 18/11 a 25/11 | Construir por Feature | Implementação, testes e PR de cada feature, revisada por outro integrante e conferida no navegador contra as pranchas. | Verificação (testes e inspeção de código). | PRs do Ciclo 6, com o código das 14 features integrado à `development` em 25 e 26/11 |
| 24/11 | Validação | A FBr validou no ambiente de validação as seis features do Ciclo 5 integradas depois de 16/11. | Validação com o cliente. | [Validação de 24/11](reunioes.md#validacao-das-funcionalidades-do-ciclo-5-pela-fbr) e aceite nas issues |
| 24/11 | Representação | Representações do produto inteiro: diagrama de atividades, mapa das features pela jornada e especificação de caso de uso. | Representação de requisitos. | [Representação de requisitos](../../requisitos/representacao.md) |
| 27/11 | Homologação e validação final | Reunião gravada com a FBr: demonstração do sistema completo no ambiente de validação, avaliação e aceite, com a ressalva de entregar até 01/12 os pedidos confirmados na reunião. A demonstração e o aceite (D5 e D6) foram registrados nas issues das features do Ciclo 6 no mesmo dia. | Validação com o cliente. | [Validação final com a FBr (27/11)](reunioes.md#validacao-final-com-a-fbr-2711), com o vídeo e a ata, e o [roteiro de homologação](../../construcao/entrega-final.md#roteiro-de-homologacao) |
| 27/11 a 01/12 | Construir por Feature (pedidos da validação final) | Registro de acessos com o que foi acessado ou feito (RF56, [DF77](../../requisitos/decisoes-fbr.md#df77)) e, se viáveis, o endereço pelo CEP (RF1, [DF75](../../requisitos/decisoes-fbr.md#df75)) e o comprovante da inscrição por e-mail (RF2, [DF76](../../requisitos/decisoes-fbr.md#df76)), cada um com a sua PR. A declaração digital ([DF78](../../requisitos/decisoes-fbr.md#df78)) fica para depois da entrega. | Organização e atualização (decisões DF75 a DF78) e verificação (testes e inspeção de código). | PRs referenciadas nas issues [#51](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/51), [#88](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/88) e [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/89) |
| 30/11 | Publicação | Publicação em produção, com a aprovação no ambiente `producao` do GitHub. | — | [Publicação em produção](../../construcao/entrega-final.md#publicacao-em-producao) |
| 01/12 | Apresentação final | Apresentação das entregas, com o sistema em produção. | — | Slides e vídeo de apresentação |

## Entregas da unidade { #entregas }

Os entregáveis do plano da Unidade 4, com onde está cada um no site. A situação é a de 29/11/2026 e é atualizada até a entrega.

| Entregável do plano | Onde está | Situação em 29/11 |
| --- | --- | --- |
| Apresentação (clareza, organização, tempo) | Slides da apresentação final | Slides prontos, em PDF na [página da unidade](index.md); vídeo gravado por partes, em edição |
| Visão de Produto e Projeto (atualizações por issues) | [Cenário atual](../../produto/cenario-atual.md), [Solução proposta](../../produto/solucao-proposta.md) e [Intervenção social](../../produto/intervencao-social.md) | Issues das Unidades 1 e 2 tratadas; da Unidade 3, a #326 (limites do MVP), tratada na [#350](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/350). Atualização em 30/11: as 18 issues da Unidade 3 e a PR de cada uma estão em [Issues do professor da Unidade 3](#issues-do-professor) |
| Processo de ESW (evidências de execução) | [Estratégia de ESW](../../processo/estrategia-esw.md) e [Execução do processo](../../visao-geral/execucao-do-processo.md) | Atualizado até o Ciclo 6, com o [fechamento do Ciclo 6](../../visao-geral/cronograma.md#ciclo-6-fechado-em-01122026) |
| Processo de ER (evidências de execução) | [Engenharia de requisitos](../../processo/engenharia-requisitos.md) e [Engenharia de requisitos na prática](../../visao-geral/execucao-do-processo.md#6-engenharia-de-requisitos-na-pratica) | Atualizado até o Ciclo 6: documentos analisados, representação e validação com os públicos |
| Rastreabilidade (atualizada) | [Estrutura de requisitos](../../visao-geral/organizacao-e-atualizacao.md#2-estrutura-de-requisitos) e a rastreabilidade de cada requisito | Gerada do catálogo a cada publicação |
| Lista de requisitos funcionais (status atualizado) | [Requisitos funcionais](../../requisitos/funcionais.md) | Estado de cada RF copiado das issues |
| Lista de requisitos não funcionais (status atualizado) | [Requisitos não funcionais](../../requisitos/nao-funcionais.md) | Verificação de cada RNF registrada nas issues (D4.5) |
| Representação de requisitos (aplicação) | [Representação de requisitos](../../requisitos/representacao.md) | Feito |
| Verificação e validação de requisitos (estratégia e aplicação) | [Verificação e validação](../../processo/verificacao-e-validacao.md), inspeções nas issues e reuniões com a FBr | Validação final com a FBr em 27/11, com o aceite do sistema ([DF73](../../requisitos/decisoes-fbr.md#df73)); inspeções registradas nas issues |
| Organização e atualização de requisitos (estratégia e aplicação) | [Organização e atualização](../../visao-geral/organizacao-e-atualizacao.md) | Em uso |
| DoR (definição e aplicação) | [DoR e DoD](../../requisitos/dor-dod.md) e o registro do DoR em cada issue | Registrado em 13 das 14 features do Ciclo 6, de 23 a 26/11, depois do início do código (seção "DoR aprovado depois do início do código" de [DoR e DoD](../../requisitos/dor-dod.md)); o RF65 espera a aprovação do termo pelo Jurídico da FBr, pedida até 30/11 |
| DoD (definição e aplicação) | [DoR e DoD](../../requisitos/dor-dod.md) e o checklist de cada issue | Ciclo 6: 10 das 14 features em "Aceita" na issue; o RF33, o RF45 e o RF49 esperam a verificação de um RNF (D4.5), e o RF65, o termo. Atualização em 30/11: o RF33, o RF45 e o RF49 chegaram a "Aceita" (13 das 14); fica só o RF65, à espera do termo |
| Escopo do produto (atualizado) | [Solução proposta](../../produto/solucao-proposta.md) e [Priorização e MVP](../../requisitos/priorizacao-e-mvp.md) | Pedidos da validação final registrados ([DF75](../../requisitos/decisoes-fbr.md#df75) a [DF78](../../requisitos/decisoes-fbr.md#df78)) e [limites do MVP](../../produto/solucao-proposta.md#limites-do-mvp) descritos |
| MVP (status atualizado e entregue totalmente) | [Features e backlog](../../visao-geral/backlog.md) e o [estado do Ciclo 6](index.md#ciclo-da-unidade) | As 54 features integradas e com o aceite da FBr registrado (D6.1); 48 em "Aceita" na issue (52 em 30/11, com o RF33, o RF45, o RF48 e o RF49), e o RF57 e o RF65 com o que falta em [Integrada não é promovida](../../visao-geral/execucao-do-processo.md#integrada-nao-e-promovida) |
| Entrega do produto de software (disponível para uso) | [Publicação em produção](../../construcao/entrega-final.md#publicacao-em-producao) | Validação no ar; produção prevista para 30/11. Atualização em 30/11: produção no ar desde 30/11, às 19:02 ([resultado da publicação](../../construcao/entrega-final.md#resultado-da-publicacao)) |
| Feedback final do cliente (gravação) | [Validação final com a FBr (27/11)](reunioes.md#validacao-final-com-a-fbr-2711), com o vídeo e a ata | Feito em 27/11: aceite da FBr ([DF73](../../requisitos/decisoes-fbr.md#df73)) |
| Cronograma (evidências de execução) | [Cronograma geral](../../visao-geral/cronograma.md) e esta página | Fechamentos dos Ciclos 3 a 6 registrados |
| Site do projeto (GitHub Pages) | Este site | Publicado a cada merge na `development` |
| Vídeo de apresentação das entregas | [Vídeo de Apresentação da Unidade 4](index.md#video-de-apresentacao-da-unidade-4) | Publicado em 30/11, no próprio site (29 min 41 s) |

## Issues do professor da Unidade 3 { #issues-do-professor }

O feedback da Unidade 3 veio em 18 issues abertas pelo professor. Cada uma foi tratada numa PR própria, que cita a issue; as issues ficaram abertas para a conferência do professor e foram fechadas em 30/11. Situação em 30/11/2026.

| Issue | Apontamento | PR | Situação |
| --- | --- | --- | --- |
| [#326](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/326) | Visão de Produto e Projeto: limites e consequências das decisões do MVP | [#350](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/350) | Integrada em 29/11 |
| [#327](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/327) | Processo de ESW: marcos do FDD reconciliados com as evidências | [#372](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/372) | Integrada em 28/11 |
| [#328](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/328) | Processo de ER: rastreabilidade das descobertas e decisões com a FBr | [#378](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/378) | Integrada em 30/11 |
| [#329](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/329) | Rastreabilidade: dependências e relações entre os requisitos do MVP | [#356](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/356), [#369](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/369) | Integradas em 28 e 29/11 |
| [#330](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/330) | Requisitos funcionais: regras de fila, agendamento e contribuição | [#356](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/356) | Integrada em 28/11 |
| [#331](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/331) | Requisitos não funcionais: resultado local separado da evidência na homologação | [#354](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/354) | Integrada em 26/11 |
| [#332](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/332) | Representação: modelo de domínio e criação dos registros | [#364](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/364) | Integrada em 28/11 |
| [#333](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/333) | Verificação e validação: objeto avaliado e resultado de cada marco | [#373](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/373) | Integrada em 29/11 |
| [#334](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/334) | Organização e atualização: efeitos da sincronização automática dos estados | [#370](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/370) | Integrada em 30/11 |
| [#335](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/335) | DoR: decisão de prontidão antes da construção | [#351](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/351) | Integrada em 29/11 |
| [#336](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/336) | DoD: evidências localizáveis das features aceitas | [#351](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/351) | Integrada em 29/11 |
| [#337](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/337) | Backlog do produto: capacidade e ordem de construção | [#369](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/369), [#374](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/374) | Integradas em 29/11 |
| [#338](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/338) | MVP: jornadas integradas e limitações dos incrementos | [#371](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/371) | Integrada em 29/11 |
| [#339](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/339) | Cronograma: situação dos ciclos e impacto das pendências | [#359](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/359), [#376](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/376) | A #359 integrada em 28/11 e a #376, com o fechamento do Ciclo 6, em 30/11 |
| [#340](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/340) | Site do projeto: referências vigentes e registros históricos | [#369](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/369), [#374](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/374) | Integradas em 29/11 |
| [#341](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/341) | Requisitos funcionais: correção e complemento de evolução depois da transferência | [#379](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/379) | Integrada em 30/11 |
| [#342](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/342) | Requisitos funcionais: jornada de emissão da declaração de comparecimento | [#368](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/368) | Integrada em 28/11 |
| [#343](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/343) | Requisitos funcionais: falhas na criação do prontuário e no convite de acesso | [#363](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/363) | Integrada em 28/11 |
