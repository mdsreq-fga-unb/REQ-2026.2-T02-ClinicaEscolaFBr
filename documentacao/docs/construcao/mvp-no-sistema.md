---
render_macros: true
---

# O MVP no sistema

Esta página mostra onde cada feature do MVP aparece no sistema em funcionamento. As features estão na ordem da jornada do paciente na clínica, agrupadas pelas áreas e pelos conjuntos da [lista de features](../visao-geral/backlog.md) do FDD.

Cada cartão liga a feature a três coisas:

- **o requisito:** o código leva ao RF, com a descrição, os critérios de aceitação e a prioridade;
- **a tela:** quem usa a feature e o caminho até ela no sistema;
- **as evidências:** a issue da feature, com o checklist do DoR e do DoD, as pull requests, a demonstração e o aceite da FBr.

## Como acessar { #como-acessar }

Os links das telas levam ao [ambiente de validação](https://validacao.clinica.fbr.edu.br), que tem dados fictícios. As contas de demonstração, uma por perfil, estão em [Acesso ao sistema](../index.md#acesso-ao-sistema), na página inicial. A inscrição, a consulta da situação e a declaração de comparecimento são públicas e não pedem conta. As outras telas pedem a conta do perfil indicado no cartão; sem ela, o link leva à tela de entrada.

O prontuário não tem endereço fixo: ele é aberto a partir de "Meus pacientes" (estagiário) ou de "Meus casos" (supervisor), no paciente escolhido.

{{ mvp_no_sistema() }}
