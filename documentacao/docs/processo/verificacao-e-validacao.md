# Estratégia de verificação e validação { #estrategia-de-verificacao-e-validacao }

Esta página reúne a estratégia de verificação e validação (V&V) dos requisitos e das features do sistema. Para cada momento do processo, ela diz quando a V&V é aplicada, o que é verificado, o que é validado, o nível de rigor e qual evidência fica registrada. As técnicas estão em [Engenharia de Requisitos](engenharia-requisitos.md#verificacao-e-validacao-de-requisitos). Os critérios de cada marco, com a evidência de cada um, estão no [DoR e DoD](../requisitos/dor-dod.md). O que já foi feito está em [Execução do processo](../visao-geral/execucao-do-processo.md#6-engenharia-de-requisitos-na-pratica).

## Verificação e validação { #conceitos }

- **Verificação:** confere se o requisito, ou a feature construída a partir dele, está **certo segundo o que foi especificado**. A pergunta é: "o requisito está bem escrito, completo, consistente e testável, e o sistema faz o que ele diz?". É feita pela equipe, com revisões, checklists, inspeções, testes e conferências automáticas.
- **Validação:** confere se o requisito é **o certo para a Clínica Escola**. A pergunta é: "é isso que a clínica precisa, do jeito que ela trabalha?". É feita com quem usa e decide: a coordenação da FBr, a secretaria, os supervisores e os estagiários. As técnicas são a validação orientada a cenários, as demonstrações, os protótipos e os testes de usabilidade.

As duas se completam, e uma não substitui a outra. A FBr valida o comportamento e o valor. A conformidade com a LGPD, com as normas do CRP e com a acessibilidade é verificada pela equipe e não é delegada ao cliente ([processo de validação](equipe-e-cliente.md#73-processo-de-validacao)).

## Quando aplicar, o que verificar e o que validar { #quando-aplicar }

A V&V acompanha o requisito do registro ao aceite, seguindo os processos do FDD. O nível de rigor de cada momento está na [seção seguinte](#nivel-de-rigor).

| Momento (quando) | O que verificar | O que validar | Quem | Evidência |
| --- | --- | --- | --- | --- |
| **1. Registro ou mudança de um requisito**, em toda PR que muda os requisitos ou o catálogo | Formato da declaração, rastreabilidade (feature → CP → OE), origem numa decisão da FBr (DF) e consistência entre o catálogo e as páginas | — (a regra nova vem de uma decisão já validada, momento 2) | Autor e revisor da PR | `verificar_catalogo.py` e `mkdocs build --strict` no CI; PR aprovada por outro integrante |
| **2. Decisão ou resposta da FBr** (reunião, e-mail ou grupo da FBr) | Impacto nos RFs e RNFs já escritos e conflito com decisões anteriores (DF substituída) | A regra de negócio, com quem decide na clínica ([DF39](../requisitos/decisoes-fbr.md#df39)) | Quem conduziu a conversa e o Líder de Requisitos | Decisão no [Registro de Decisões](../requisitos/decisoes-fbr.md), com a data e a fonte; ata ou print em [Reuniões](../historico/unidade-3/reunioes.md) |
| **3. Lista de features e MVP** (Construir uma Lista de Features e Planejar por Feature) | Tamanho, sobreposição e correspondência com o modelo do domínio de cada feature; limite de capacidade do MVP | Prioridade, valor de negócio e recorte do MVP | Equipe; coordenação da FBr | [Revisão da lista de features](../visao-geral/execucao-do-processo.md#2-revisao-da-lista-de-features) e [validação do MVP](../requisitos/priorizacao-e-mvp.md#1024-validacao-do-mvp-com-o-cliente) |
| **4. Entrada no ciclo (DoR)**, antes de a feature ser construída | Checklist do [DoR](../requisitos/dor-dod.md#913-checklist-de-criterios): estrutura, clareza, critérios de aceitação verificáveis, dependências, RNFs, segurança, acessibilidade e viabilidade, mais a [verificação rápida da redação](../requisitos/dor-dod.md#914-verificacao-rapida-da-redacao) | Se alguma decisão em aberto com a FBr muda o comportamento central da feature (R4) | Líder de Feature e um revisor | Checklist na issue e [registro da avaliação](../requisitos/dor-dod.md#915-resultado-da-avaliacao) com data, avaliador, revisor e resultado (R8.1) |
| **5. Protótipo do ciclo**, antes da construção | Se as telas seguem os critérios de aceitação e os RNFs de acessibilidade (CP14) | As telas e os fluxos, com a FBr, em cenários da clínica | Equipe; coordenação e equipe técnica da FBr | [Protótipos](../construcao/prototipos.md) e ata da validação (por exemplo, a [do Ciclo 3](../historico/unidade-3/reunioes.md#reuniao-de-validacao-do-prototipo-do-ciclo-3-com-a-fbr)) |
| **6. Design inspecionado (DoD 1)**, ao fim do Projetar por Feature | Modelo detalhado, consistência com o domínio, viabilidade, acessibilidade, segurança e LGPD, normas do CRP e restrições do atendimento presencial | — | Líder de Feature, um revisor e a confirmação de outro integrante | Comentário "Inspeção de design (DoD 1)" e o `/de-acordo` (D1.8) na issue |
| **7. Código concluído e inspecionado (DoD 2 e 3)**, durante o Construir por Feature | Todos os critérios de aceitação implementados (D2.1), com os testes unitários passando (D2.4), e os testes citando o RF e os RNFs no nome, para o relatório do D4.5; padrões de código; revisão por quem não é o autor | — | Desenvolvedor e revisor da PR | CI verde (lint, tipos, testes de API e de web, e2e) e PR aprovada (D3.1) |
| **8. Promovido para a versão integrada (DoD 4)**, no merge na `development` | Testes de novo na versão integrada e RNFs da feature no patamar exigido (D4.5) | — | Robô de acompanhamento e Líder de Feature | Tabela de RNFs do robô na issue, a partir dos relatórios dos testes e dos registros `/rnf` ([Verificação dos RNFs](boas-praticas-github.md#verificacao-dos-rnfs-d45)) |
| **9. Demonstrada e aceita (DoD 5 e 6)**, ao fim de cada ciclo | — | Comportamento e valor da feature, com cenários próximos da operação da clínica; observações e correções pedidas | Coordenação da FBr (Robson Araújo registra o aceite, [DF39](../requisitos/decisoes-fbr.md#df39)) e a equipe | Ata ou mensagem da FBr; `/demonstrada` e `/aceite` na issue; cada correção numa issue própria (D6.2) |
| **10. Teste de usabilidade com usuários** | — | Se pessoas sem treinamento fazem as tarefas principais ([RNF22](../requisitos/nao-funcionais.md#rnf22) e [RNF30](../requisitos/nao-funcionais.md#rnf30)) | Supervisores e estagiários, aplicados pela FBr | Planilha de tarefas e observações, registrada em [Reuniões](../historico/unidade-3/reunioes.md) e com `/rnf` na issue |
| **11. Revisão externa** (verificação cruzada e issues do professor) | Problemas de qualidade apontados por quem não escreveu os requisitos | — | Equipe revisora e professor; Líder de Requisitos responde | [Análise do Feedback](../requisitos/analise-feedback.md), com a decisão sobre cada apontamento |
| **12. Fechamento do ciclo** | Estado de cada feature na issue e no catálogo; previsto e realizado | Pendências de validação que ficam para o ciclo seguinte | Equipe | [Fechamento dos ciclos](../visao-geral/cronograma.md#fechamento-dos-ciclos) e [pendências de validação](../requisitos/analise-feedback.md#pendencias-de-validacao-com-a-fbr) |

## Nível de rigor { #nivel-de-rigor }

O rigor da V&V é proporcional ao risco do requisito. Um erro com dado de saúde, com o sigilo do prontuário ou com o acesso de quem usa leitor de tela tem consequência maior para a clínica e para o paciente (LGPD, Código de Ética do Psicólogo e normas do CRP) do que um erro de texto. O nível segue uma regra objetiva, e não a escolha de quem avalia, e fica escrito no registro do DoR (seção seguinte).

| Nível | Quando se aplica | O que é exigido |
| --- | --- | --- |
| **Alto** | Features com dados de saúde, prontuário, evolução, sigilo ou controle de acesso (CP6, CP7 e CP12) e os RNFs de segurança, auditoria, acessibilidade e usabilidade: RNF10, RNF22, RNF24, RNF25, RNF51, RNF52 e RNF56 | Tudo do nível padrão, e cada um desses RNFs só conta como verificado no D4.5 com **duas fontes de evidência diferentes**, as que o robô de acompanhamento exige (`ORIGENS_EXIGIDAS` em `.github/scripts/feature-status/rnfs.cjs`):<br>• **RNF10, RNF25, RNF51 e RNF52:** teste da API que cite o RF e o RNF **e** registro com `/rnf` da parte que o teste não cobre (por exemplo, a inspeção da interface ou das permissões do banco na implantação);<br>• **RNF24 e RNF56:** e2e com a verificação automática **e** teste com o leitor de tela de verdade (VoiceOver);<br>• **RNF22:** e2e das interações **e** registro com `/rnf` do teste com pessoas.<br>Os outros RNFs contam com uma fonte só: um teste que cite o RF e o RNF, ou um registro com `/rnf`. As regras críticas também ficam no banco (gravação só por inserção e permissões do usuário da aplicação), e as respostas negadas são testadas |
| **Padrão** | As demais features do MVP | DoR com todos os critérios [B]; inspeção de design com confirmação independente (D1.8); todos os critérios de aceitação implementados (D2.1) e os testes passando (D2.4), com os testes citando o RF e os RNFs no nome; e2e com verificação automática de acessibilidade e as larguras de 320 a 1920 px; revisão da PR por outro integrante; demonstração e aceite da FBr |
| **Básico** | Mudança só de documentação que não altera regra de negócio, e mudança de CI | Build estrito do site, conferência do catálogo, CI verde e revisão da PR por outro integrante. Se a mudança alterar uma regra, ela passa a seguir o nível da feature afetada |

**Como o nível é definido e registrado.** Na avaliação do DoR, o avaliador aplica a regra da tabela: a feature é de nível **alto** se for da CP6, da CP7 ou da CP12, ou se algum RNF que a restringe (seção "RNFs que restringem a feature" da issue) estiver na lista do nível alto. Nos outros casos, é de nível **padrão**. O resultado entra no registro do DoR, na linha "Nível de V&V" ([modelo do registro](../requisitos/dor-dod.md#915-resultado-da-avaliacao)), e o revisor do DoR confere a regra. O nível básico vale só para pull requests que não pertencem a uma feature. Independentemente do registro, o robô exige as duas fontes de evidência dos RNFs do nível alto no D4.5. Nos registros do DoR feitos antes de 13/11/2026, o nível não está escrito e segue a mesma regra.

Os requisitos fora do MVP passam pelos momentos 1, 2, 3 e 11: a redação é verificada e a prioridade é validada com a FBr. O DoR e os momentos seguintes só se aplicam quando eles entram num ciclo.

## Onde ficam as evidências { #evidencias }

Toda evidência fica num lugar público do projeto, ligada ao requisito ou à feature. Uma verificação sem evidência registrada não conta como feita.

| Evidência | Onde fica | Ligação com o requisito |
| --- | --- | --- |
| Avaliação do DoR, inspeção de design, `/de-acordo`, `/rnf`, `/demonstrada` e `/aceite` | Comentários na issue da feature | A issue é o campo "issue" do catálogo e aparece no título do RF |
| Revisão do código e da documentação | Pull request aprovada | A PR cita a issue da feature (conferido no CI) |
| Resultados dos testes e verificação dos RNFs | Execuções do CI e tabela de RNFs do robô na issue | O nome de cada teste cita o RF e o RNF |
| Decisões e respostas da FBr | [Registro de Decisões](../requisitos/decisoes-fbr.md) e Reuniões da [Unidade 3](../historico/unidade-3/reunioes.md) e da [Unidade 4](../historico/unidade-4/reunioes.md) | A DF é a "Origem" de cada requisito no catálogo |
| Apontamentos externos | [Análise do Feedback](../requisitos/analise-feedback.md) e issues do professor | Cada apontamento cita o requisito |
| Situação de cada feature no ciclo | [Fechamento dos ciclos](../visao-geral/cronograma.md#fechamento-dos-ciclos) e o "Estado da feature" da issue | O estado é o marco do FDD alcançado |

## Registro das validações com a FBr { #registro-das-validacoes }

Cada validação com a FBr avaliou um objeto diferente: um **protótipo** (as telas, antes da construção), uma **regra de negócio** (uma resposta que vira decisão), a **funcionalidade integrada** (o sistema no ambiente de validação) ou o **conjunto demonstrado** (as jornadas do sistema percorridas de ponta a ponta). As quatro avaliações se completam, mas não são equivalentes: o aceite de um protótipo não é o aceite da funcionalidade construída.

| Data | Objeto avaliado | Versão ou material | O que foi percorrido | Quem avaliou | Resultado e decisões | O que gerou de correção |
| --- | --- | --- | --- | --- | --- | --- |
| 02 e 07/10 | Regra de negócio e recorte do MVP | Requisitos e MVP da Unidade 2 | Lista de requisitos e prioridades | Robson Araújo e Thiago Viana | MVP validado; [DF06](../requisitos/decisoes-fbr.md#df06) a [DF14](../requisitos/decisoes-fbr.md#df14) | Ajustes nos RFs, registrados na [validação do MVP](../requisitos/priorizacao-e-mvp.md#1024-validacao-do-mvp-com-o-cliente) |
| 23/10 | Protótipo do Ciclo 3 | [Protótipos](../construcao/prototipos.md) do Ciclo 3 | Telas da inscrição, da triagem, da distribuição, do vínculo, do agendamento e do prontuário | Robson Araújo e Thiago Viana | Aprovado; [DF15](../requisitos/decisoes-fbr.md#df15) a [DF33](../requisitos/decisoes-fbr.md#df33) | RFs e protótipos ajustados, e o RF19 removido ([ata](../historico/unidade-3/reunioes.md#reuniao-de-validacao-do-prototipo-do-ciclo-3-com-a-fbr)) |
| 30 e 31/10 | Regras de negócio | Perguntas da equipe | — | Robson Araújo | [DF34](../requisitos/decisoes-fbr.md#df34) a [DF46](../requisitos/decisoes-fbr.md#df46) | Regras incorporadas aos RFs do Ciclo 4 |
| 06/11 | Funcionalidade integrada do Ciclo 3, ao vivo | Ambiente de validação | Inscrição, triagem, distribuição, vínculo e agendamento, do ponto de vista do paciente e da equipe | Thiago Viana; os protótipos do Ciclo 4 seguiram por e-mail, por falta de tempo | Aceite das features do Ciclo 3; [DF47](../requisitos/decisoes-fbr.md#df47) a [DF49](../requisitos/decisoes-fbr.md#df49), [DF60](../requisitos/decisoes-fbr.md#df60) e [DF61](../requisitos/decisoes-fbr.md#df61) | CPF do responsável (DF47), contato sem canal preferencial (DF48), horários de 10 em 10 minutos (DF49) e RG opcional (DF60) ([ata](../historico/unidade-3/reunioes.md#reuniao-de-validacao-do-ciclo-3-com-a-fbr)) |
| 10 a 12/11 | Funcionalidade integrada do Ciclo 4, por e-mail, os protótipos do Ciclo 4 e teste de usabilidade | Ambiente de validação, com o roteiro por e-mail, e os protótipos enviados em 06/11 | Features do Ciclo 4 e as propostas dos protótipos; no teste, a distribuição e o vínculo ([RNF22](../requisitos/nao-funcionais.md#rnf22)) | Robson Araújo, com estagiários, um supervisor e a secretária | Aceite em 11/11; [DF50](../requisitos/decisoes-fbr.md#df50) a [DF58](../requisitos/decisoes-fbr.md#df58) | A dificuldade do supervisor virou pendência ([respostas de 11/11](../historico/unidade-3/reunioes.md#respostas-da-fbr-sobre-a-demonstracao-do-ciclo-4), [respostas de 12/11](../historico/unidade-3/reunioes.md#respostas-da-fbr-de-12-11-e-teste-de-usabilidade) e [registro do teste](../historico/unidade-3/reunioes.md#registro-do-teste-de-usabilidade-rnf22)) |
| 16/11 | Protótipo do Ciclo 5 e o que estava no ambiente de validação | PDF do Ciclo 5 e ambiente de validação | As telas das sete features e o RF48 já integrado | Robson Araújo, com os supervisores Alexandre e Ana | Validado; [DF59](../requisitos/decisoes-fbr.md#df59) | O pedido da próxima data no RF17 virou pendência ([registro](../historico/unidade-3/reunioes.md#validacao-do-ciclo-5-pela-fbr)) |
| 24/11 | Funcionalidade integrada: seis features do Ciclo 5 | Ambiente de validação, com um roteiro passo a passo | RF41, RF29, RF39, RF56, RF17 e RF44 | Robson Araújo, com os professores Alexandre e Lauana e a supervisora Elaine | "Tá tudo ok"; [DF62](../requisitos/decisoes-fbr.md#df62) | Nenhuma ([registro](../historico/unidade-4/reunioes.md#validacao-das-funcionalidades-do-ciclo-5-pela-fbr)) |
| 25/11 | Regras de negócio do Ciclo 6 | Dúvidas pendentes no grupo | — | Robson Araújo | [DF63](../requisitos/decisoes-fbr.md#df63) a [DF72](../requisitos/decisoes-fbr.md#df72) | O supervisor também complementa a evolução (DF68) e outras regras do Ciclo 6 ([registro](../historico/unidade-4/reunioes.md#respostas-da-fbr-as-duvidas-pendentes-2511)) |
| 27/11 | Conjunto demonstrado: o sistema completo, e os protótipos do Ciclo 6 | Ambiente de validação, gravado | As duas jornadas, da inscrição de uma paciente nova à alta, ao relatório final, à declaração e à revogação | Robson Araújo e Thiago Viana | Aceite do sistema, com ressalva; [DF73](../requisitos/decisoes-fbr.md#df73) a [DF78](../requisitos/decisoes-fbr.md#df78) | Registro de acessos detalhado (RF56), endereço pelo CEP (RF1) e comprovante por e-mail (RF2), em PRs próprias; declaração digital (RF45) depois da entrega ([ata](../historico/unidade-4/reunioes.md#validacao-final-com-a-fbr-2711)) |

### O que cada aceite cobre { #o-que-cada-aceite-cobre }

O aceite de uma feature (D6.1) é registrado com `/aceite` na issue, com a evidência. Ele se refere a objetos diferentes conforme o ciclo, e todas as features do MVP já têm o aceite registrado na issue:

| Features | Protótipo (R7.3) | Funcionalidade integrada (D5 e D6) |
| --- | --- | --- |
| Ciclo 3 | Aprovado em 23/10, antes da construção | Demonstrada ao vivo no ambiente de validação em 06/11, para o Thiago Viana, e aceita em 06 e 11/11 |
| Ciclo 4 | Enviado em 06/11 e validado na resposta de 11/11, quando a construção já tinha começado | Demonstrada por e-mail em 10/11 e aceita na resposta de 11/11, sem demonstração ao vivo; o RF51 foi aceito em 06/11, o RF8 em 16/11 e o RF57 em 27/11, com o aceite do sistema |
| Ciclo 5 | Validado em 16/11 | RF48 aceito em 16/11; as outras seis conferidas pela FBr no ambiente de validação, com roteiro, e aceitas em 24/11 |
| Ciclo 6 | Validado em 27/11, junto com o sistema, depois da construção | Demonstradas no conjunto do sistema em 27/11; o aceite de cada uma, registrado na issue, cita o aceite do sistema (DF73) |

No Ciclo 6, o protótipo não foi validado antes da construção: a FBr respondeu às dúvidas das regras em 25/11 e, em 27/11, avaliou as telas no sistema, com o código das 14 features já na `development`. A FBr não avaliou cada feature isolada: o `/aceite` de cada uma cita o aceite do conjunto demonstrado ([DF73](../requisitos/decisoes-fbr.md#df73)).

O aceite (D6.1) não é o estado da feature. O estado só chega a "Aceita" quando todos os itens do DoR e do DoD estão marcados na issue. Em 29/11, seis features têm o aceite registrado e ainda não estão em "Aceita", porque falta outro registro:

| Feature | Estado na issue | O que falta |
| --- | --- | --- |
| RF57 e RF65 | Planejada | O texto do termo de consentimento, com o Jurídico da FBr até 30/11 (R4.4) |
| RF48 | Código inspecionado | O RNF47 na carga da validação (D4.5) |
| RF45 | Código inspecionado | O RNF40 na carga da validação (D4.5) |
| RF49 | Código inspecionado | O RNF47 na carga da validação (D4.5) |
| RF33 | Código inspecionado | O registro do RNF25, depois da correção da falha que a inspeção encontrou (D4.5) |

**Atualização em 30/11/2026.** O RF33 chegou a "Aceita": a correção entrou com a [#382](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/382), e o [registro do RNF25](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/issues/131#issuecomment-7283657132) foi feito na issue. À noite, o RF45, o RF48 e o RF49 também chegaram a "Aceita", com o RNF40 e o RNF47 verificados na carga completa ([46513800306](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/actions/runs/46513800306)). Ficam duas features com o aceite registrado fora de "Aceita": o RF57 e o RF65, à espera do termo.

Se o Jurídico mudar o texto do termo, a mudança entra numa PR própria, como correção pedida pela FBr (D6.2), e o RF57 e o RF65 recebem um novo `/aceite` na issue.

**Atualização em 30/11/2026.** A FBr adotou a versão 1.0 do termo sem esperar o Jurídico ([DF79](../requisitos/decisoes-fbr.md#df79)), e ela entra pela [#390](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-ClinicaEscolaFBr/pull/390). Com a 1.0 integrada à `development`, o R4.4 do RF57 e do RF65 pode ser marcado. O Jurídico da UP10 revisa o texto em paralelo, e ajustes entram como versão 1.1, como descrito acima.

### Regras ainda propostas pela equipe { #regras-propostas-pela-equipe }

Uma regra que a FBr ainda não decidiu fica nas [pendências de validação](../requisitos/analise-feedback.md#pendencias-de-validacao-com-a-fbr) com o **padrão adotado até a resposta**, que é o resultado provisório da verificação interna. No requisito, ela aparece como "proposta da equipe", e não ganha uma DF. Quando a FBr responde, a regra vira uma DF, sai das pendências e o requisito passa a citar a decisão. Se a resposta muda o padrão adotado, a correção entra numa PR própria, como as do RF56, do RF1 e do RF2 depois da validação final.

## Limites conhecidos { #limites-conhecidos }

- **Pacientes e responsáveis:** não houve validação direta com esse público. O contato com os pacientes passa pela clínica, por causa do sigilo e da LGPD. A área pública (inscrição, consulta da fila e confirmação de presença) foi validada com a coordenação e verificada pelos RNFs de usabilidade e acessibilidade. A pergunta está nas [pendências de validação](../requisitos/analise-feedback.md#pendencias-de-validacao-com-a-fbr).
- **Demonstrações a distância:** a demonstração do Ciclo 4 foi enviada por e-mail, com o link dos protótipos, e a FBr respondeu no grupo. O registro está em [Reuniões](../historico/unidade-3/reunioes.md#respostas-da-fbr-sobre-a-demonstracao-do-ciclo-4). A demonstração ao vivo, no ambiente de validação, continua sendo a forma preferida.
- **Teste de usabilidade:** é aplicado pela própria FBr, com supervisores e estagiários. A equipe recebe as tarefas e as observações, mas não acompanha a sessão.
