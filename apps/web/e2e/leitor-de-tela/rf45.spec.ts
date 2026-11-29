import { voiceOverTest as test } from "@guidepup/playwright";
import { expect } from "@playwright/test";
import type {
  DeclaracaoComparecimento,
  SessaoComPresenca,
  VerificacaoAtual,
} from "@clinica/shared";
import { anexarFala, irAte, simularRotas } from "./apoio";

// RNF43 do RF45: com o VoiceOver de verdade, a pessoa que já confirmou a
// identidade (RF52) emite a declaração de uma sessão e ouve a pré-visualização na
// ordem da folha: o título, o texto com o nome, a data e os horários, o espaço da
// assinatura e do CRP e, no fim, os botões "Voltar" e "Imprimir". A API é
// simulada com os tipos de @clinica/shared, como nos outros testes desta pasta.

const NUMERO = "2026-00398";
const SESSAO = "00000000-0000-4000-8000-000000001105";

const verificacao = (): VerificacaoAtual => ({
  numero: NUMERO,
  expiraEm: new Date(Date.now() + 15 * 60_000).toISOString(),
});

// Sessão das 14h às 14h50 de Brasília (17h UTC), como na prancha 8-3.
const SESSOES: SessaoComPresenca[] = [
  {
    id: SESSAO,
    inicio: "2026-11-05T17:00:00.000Z",
    estagiario: "Ana Beatriz Costa",
  },
];

const declaracao = (): DeclaracaoComparecimento => ({
  emissaoId: "00000000-0000-4000-8000-000000004501",
  emitidaEm: new Date().toISOString(),
  paciente: "Maria Aparecida Souza",
  sessao: {
    id: SESSAO,
    inicio: "2026-11-05T17:00:00.000Z",
    termino: "2026-11-05T17:50:00.000Z",
  },
});

test.describe("Leitor de tela na declaração de comparecimento", () => {
  test("com o VoiceOver, a pessoa ouve a declaração na ordem da folha, com o nome, a data e os horários, e os botões Voltar e Imprimir (RF45, RNF43)", async ({
    page,
    voiceOver,
  }) => {
    await simularRotas(page, {
      "GET /verificacao": verificacao,
      "GET /declaracoes/minhas-sessoes": () => SESSOES,
      [`POST /declaracoes/minhas-sessoes/${SESSAO}/emissao`]: declaracao,
    });
    await page.goto("/declaracoes", { waitUntil: "load" });
    await page.getByRole("table").waitFor();
    await voiceOver.navigateToWebContent();

    try {
      // A emissão leva o foco ao título da folha. O cursor do VoiceOver vai até o
      // foco do teclado e a leitura segue a folha na ordem. O título tem
      // text-transform e pode ser falado em maiúsculas.
      await page
        .getByRole("button", {
          name: "Emitir declaração da sessão de 05/11/2026",
        })
        .click();
      const titulo = page.getByRole("heading", {
        name: "Declaração de comparecimento",
      });
      await expect(titulo).toBeFocused();
      await voiceOver.perform(
        voiceOver.keyboardCommands.moveCursorToKeyboardFocus,
      );
      await irAte(voiceOver, /declaração de comparecimento/i);
      await irAte(voiceOver, "Maria Aparecida Souza");
      await irAte(voiceOver, "05/11/2026");
      await irAte(voiceOver, "14:00");
      await irAte(voiceOver, "14:50");
      await irAte(voiceOver, "Assinatura e Carimbo do Psicólogo Responsável");
      await irAte(voiceOver, "CRP");
      await irAte(voiceOver, /Voltar.*(button|botão)/i);
      await irAte(voiceOver, /Imprimir.*(button|botão)/i);
      const log = (await voiceOver.spokenPhraseLog()).join(" | ");
      expect(log).not.toMatch(/queixa|prioridade|erro/i);
    } finally {
      await anexarFala(test.info(), voiceOver, "fala-declaracao.json");
    }
  });
});
