import { voiceOverTest as test } from "@guidepup/playwright";
import { expect } from "@playwright/test";
import {
  continuar,
  preencherDados,
  preencherTriagem,
} from "../apoio-inscricao";
import { anexarFala, irAte, simularRotas } from "./apoio";

// Parte do RNF56 que pede o leitor de tela no termo de consentimento (RF57): com
// o VoiceOver de verdade, a pessoa ouve o título do termo e a versão, os tópicos
// como botões que abrem o texto, a concordância como caixa de seleção e o motivo
// de o envio estar desativado. A parte automática (axe e teclado) está no
// e2e/rf57.spec.ts. A API é simulada, como nos outros testes desta pasta.

test.describe("Leitor de tela no termo de consentimento (RF57)", () => {
  test("com o VoiceOver, a pessoa ouve o termo e a versão, os tópicos, a concordância e por que o envio está desativado (RF57, RNF56)", async ({
    page,
    voiceOver,
  }) => {
    await simularRotas(page, {
      "GET /termo/vigente": () => ({
        versao: "0.1",
        titulo: "Termo de consentimento fictício",
        introducao: "Texto fictício do termo, só para o teste.",
        topicos: [
          { titulo: "1. O que coletamos", corpo: "Texto fictício." },
          { titulo: "2. Para que usamos", corpo: "Texto fictício." },
        ],
        provisoria: true,
        vigenteDesde: "2026-11-01T00:00:00.000Z",
      }),
    });
    await page.goto("/inscricao", { waitUntil: "load" });
    await preencherDados(page);
    await continuar(page);
    await preencherTriagem(page);
    await continuar(page);
    const aceite = page.locator("#aceiteTermo");
    await expect(aceite).toBeEnabled();
    // Só a confirmação dos dados: sem a concordância, o envio fica desativado.
    await page.locator("#confirmado").check();
    await voiceOver.navigateToWebContent();

    try {
      // A revisão lista todos os dados antes do termo; o cursor do VoiceOver
      // começa na confirmação dos dados, logo antes do termo.
      await page.locator("#confirmado").focus();
      await voiceOver.perform(
        voiceOver.keyboardCommands.moveCursorToKeyboardFocus,
      );
      await irAte(
        voiceOver,
        /heading.*Termo de consentimento para tratamento de dados/i,
      );
      // O selo da versão é lido em três falas: "Versão", "0.1" e "(provisória)".
      await irAte(voiceOver, "Versão");
      await irAte(voiceOver, "0.1");
      await irAte(voiceOver, "(provisória)");
      await irAte(voiceOver, "Texto fictício do termo, só para o teste.");
      // Cada tópico é um botão que abre o texto do termo.
      await irAte(voiceOver, "1. O que coletamos");
      expect(await voiceOver.lastSpokenPhrase()).toMatch(/button|botão/i);
      await expect(
        page.getByRole("button", { name: /1\. O que coletamos/ }),
      ).toHaveAttribute("aria-expanded", "false");
      await irAte(voiceOver, "2. Para que usamos");
      await irAte(voiceOver, /heading.*Sua concordância/i);
      // A concordância é lida como caixa de seleção, com o texto do aceite.
      await irAte(voiceOver, "Li este termo e concordo");
      for (let i = 0; i < 3; i++) {
        if (/checkbox|caixa/i.test(await voiceOver.lastSpokenPhrase())) break;
        await voiceOver.next();
      }
      expect(await voiceOver.lastSpokenPhrase()).toMatch(/checkbox|caixa/i);
      // O envio fica desativado e descrito pelo motivo.
      await irAte(voiceOver, /Confirmar e enviar inscrição/);
      expect(await voiceOver.lastSpokenPhrase()).toMatch(
        /dimmed|esmaecido|indisponível|unavailable/i,
      );
      await expect(
        page.getByRole("button", { name: "Confirmar e enviar inscrição" }),
      ).toHaveAccessibleDescription(
        "Marque a confirmação dos dados e a concordância com o termo para enviar.",
      );
    } finally {
      await anexarFala(test.info(), voiceOver, "fala-termo.json");
    }
  });
});
