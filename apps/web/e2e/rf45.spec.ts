import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  entrar,
  fecharContextos,
  focoVisivel,
  semViolacoes,
  tabAte,
} from "./apoio";
import { criarCaso, verificar } from "./apoio-declaracoes";

// Acessibilidade da emissão da declaração de comparecimento (RF45, RNF43), com a
// API, o banco e a verificação de identidade reais (RF52). O RNF43 pede a mesma
// meta da CP14: navegação por teclado, contraste e leitor de tela. Aqui fica a
// parte automática: só o teclado, do botão "Emitir declaração" da sessão até a
// pré-visualização e de volta, com o foco visível, e o axe na pré-visualização,
// que inclui o contraste. A lista de sessões já é verificada no rf44.spec.ts, e o
// leitor de tela, em leitor-de-tela/rf45.spec.ts.

const dataBr = (d: Date) =>
  d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });

const semRolagemLateral = (page: Page) =>
  page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );

// Do botão da sessão à pré-visualização e de volta, só com o teclado.
async function emitirPeloTeclado(
  page: Page,
  area: Page | Locator,
  inicio: Date,
) {
  const emitir = area.getByRole("button", {
    name: `Emitir declaração da sessão de ${dataBr(inicio)}`,
  });
  await tabAte(page, emitir);
  await focoVisivel(emitir);
  await page.keyboard.press("Enter");

  // O foco vai para o título da folha, para o leitor de tela começar por ele.
  const titulo = page.getByRole("heading", {
    name: "Declaração de comparecimento",
  });
  await expect(titulo).toBeFocused();
  await expect(
    page.getByRole("region", {
      name: "Pré-visualização da declaração de comparecimento",
    }),
  ).toBeVisible();
  expect(await semRolagemLateral(page)).toBe(true);
  await semViolacoes(page);

  // "Voltar" e "Imprimir" chegam pelo Tab, com o foco visível.
  const voltar = page.getByRole("button", { name: "Voltar" });
  const imprimir = page.getByRole("button", { name: "Imprimir" });
  await tabAte(page, voltar);
  await focoVisivel(voltar);
  await tabAte(page, imprimir);
  await focoVisivel(imprimir);

  // Ao voltar, o foco retorna ao botão da mesma sessão.
  await tabAte(page, voltar);
  await page.keyboard.press("Enter");
  await expect(emitir).toBeFocused();
}

test.afterEach(fecharContextos);

for (const [dispositivo, tamanho] of [
  ["celular", { width: 360, height: 800 }],
  ["computador", { width: 1366, height: 900 }],
] as const) {
  test(`no ${dispositivo}, o paciente emite a declaração só com o teclado, e a pré-visualização passa pelo axe (RF45, RNF43)`, async ({
    page,
    request,
    playwright,
  }) => {
    const marca = `${dispositivo} ${Date.now()}`;
    const email = `rf45.${Date.now().toString(36)}@example.com`;
    const caso = await criarCaso(
      playwright,
      `Paciente fictício RF45 ${marca}`,
      email,
      [{ dias: -7, status: "realizada" }],
    );
    await page.setViewportSize(tamanho);
    await page.goto("/declaracoes");
    await verificar(page, request, caso.numero, email);
    await emitirPeloTeclado(page, page, caso.inicios.realizada[0]);
  });

  test(`no ${dispositivo}, a secretaria emite a declaração da ficha só com o teclado, e a pré-visualização passa pelo axe (RF45, RNF43)`, async ({
    browser,
    playwright,
  }) => {
    const marca = `secretaria ${dispositivo} ${Date.now()}`;
    const caso = await criarCaso(
      playwright,
      `Paciente fictício RF45 ${marca}`,
      `rf45.s.${Date.now().toString(36)}@example.com`,
      [{ dias: -7, status: "realizada" }],
    );
    const page = await entrar(browser, "secretaria");
    await page.setViewportSize(tamanho);
    await page.goto(`/pacientes/${caso.casoId}`);
    const secao = page.getByRole("region", {
      name: "Sessões com presença registrada",
    });
    await expect(secao).toBeVisible();
    await emitirPeloTeclado(page, secao, caso.inicios.realizada[0]);
  });
}
