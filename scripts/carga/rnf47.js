// Teste de carga do RNF47 na consulta dos indicadores operacionais (RF48) e na
// exportação do relatório institucional em PDF (RF49): até 10 pessoas da
// coordenação ao mesmo tempo, cada uma com um período de 12 meses, sobre a massa
// de dois semestres criada por apps/api/src/scripts/semear-carga.ts. Cada pessoa
// consulta os indicadores e exporta o PDF da mesma consulta, com a referência da
// tela, como no uso real. O RNF47 pede até 5 segundos para cada um, sem falar em
// percentil; por isso, o limite vale para a operação mais lenta, e não para o
// percentil 95.
//
// Uso: k6 run -e API=http://localhost:3333 -e SENHA_CARGA=... scripts/carga/rnf47.js
// Opções: -e USUARIOS=10 -e DURACAO=5m -e RELATORIO=relatorio-testes/carga-rnf47.json
import http from "k6/http";
import { check, sleep } from "k6";

const API = __ENV.API || "http://localhost:3333";
const DOMINIO = "carga.fbr.edu.br";
const USUARIOS = Number(__ENV.USUARIOS || 10);
const DURACAO = __ENV.DURACAO || "5m";
const LIMITE = 5000;

export const options = {
  noCookiesReset: true,
  scenarios: {
    coordenacao: { executor: "constant-vus", vus: USUARIOS, duration: DURACAO },
  },
  thresholds: {
    "http_req_duration{operacao:indicadores}": [`max<${LIMITE}`],
    "http_reqs{operacao:indicadores}": ["count>0"],
    "http_req_duration{operacao:exportar_pdf}": [`max<${LIMITE}`],
    "http_reqs{operacao:exportar_pdf}": ["count>0"],
    checks: ["rate>0.99"],
  },
};

// Operações medidas, com o RF de cada uma, para o resumo e o relatório do D4.5.
const OPERACOES = [
  { operacao: "indicadores", rf: "RF48", nome: "indicadores (12 meses)" },
  { operacao: "exportar_pdf", rf: "RF49", nome: "PDF do relatório (12 meses)" },
];

// Período de 12 meses que termina hoje, em Brasília: o maior que o RNF47 cobre.
function periodo() {
  const hoje = new Date(Date.now() - 3 * 3_600_000);
  const fim = hoje.toISOString().slice(0, 10);
  const inicio = new Date(hoje);
  inicio.setUTCFullYear(inicio.getUTCFullYear() - 1);
  inicio.setUTCDate(inicio.getUTCDate() + 1);
  return { inicio: inicio.toISOString().slice(0, 10), fim };
}

const json = { headers: { "Content-Type": "application/json" } };

// Cada pessoa simulada entra uma vez com uma das 10 contas da coordenação (RF50).
let entrou = false;
function entrar() {
  if (entrou) return;
  sleep(Math.random() * 3);
  const res = http.post(
    `${API}/auth/login`,
    JSON.stringify({
      email: `coordenacao${((__VU - 1) % 10) + 1}@${DOMINIO}`,
      senha: __ENV.SENHA_CARGA,
    }),
    json,
  );
  check(res, { entrou: (r) => r.status === 200 || r.status === 201 });
  entrou = true;
}

export default function () {
  entrar();
  const { inicio, fim } = periodo();
  const res = http.get(`${API}/indicadores?inicio=${inicio}&fim=${fim}`, {
    tags: { rnf: "RNF47", operacao: "indicadores" },
  });
  const consultou = check(res, {
    "indicadores do período": (r) =>
      r.status === 200 && r.json("vagas.ocupadas") !== undefined,
  });
  // O PDF da consulta exibida, com a referência que a tela recebeu (RF49).
  if (consultou) {
    const referencia = encodeURIComponent(res.json("referencia"));
    const pdf = http.get(
      `${API}/indicadores/relatorio.pdf?inicio=${inicio}&fim=${fim}&referencia=${referencia}`,
      { tags: { rnf: "RNF47", operacao: "exportar_pdf" } },
    );
    check(pdf, {
      "PDF do relatório": (r) =>
        r.status === 200 &&
        String(r.headers["Content-Type"]).startsWith("application/pdf"),
    });
  }
  sleep(1 + Math.random() * 2);
}

// Resultado no formato dos relatórios de teste do CI, para o D4.5 do RF48 e do RF49.
export function handleSummary(dados) {
  const metrica = (nome) => dados.metrics[nome];
  const passou = (nome) =>
    Boolean(metrica(nome)) &&
    Object.values(metrica(nome).thresholds ?? {}).every((t) => t.ok);
  const respostasCertas = passou("checks");
  const linhas = [];
  const assertionResults = [];
  for (const { operacao, rf, nome } of OPERACOES) {
    const duracao = `http_req_duration{operacao:${operacao}}`;
    const pedidos = `http_reqs{operacao:${operacao}}`;
    const ok = passou(duracao) && passou(pedidos) && respostasCertas;
    const valores = metrica(duracao)?.values ?? {};
    const n = metrica(pedidos)?.values?.count ?? 0;
    linhas.push(
      `| RNF47 | ${nome} | ${n} | ${Math.round(valores["p(95)"] ?? NaN)} ms | ${Math.round(valores.max ?? NaN)} ms | ${LIMITE} ms | ${ok ? "✅" : "❌"} |`,
    );
    assertionResults.push({
      fullName:
        rf === "RF48"
          ? `Carga: indicadores operacionais de um período de 12 meses com ${USUARIOS} pessoas da coordenação ao mesmo tempo por ${DURACAO}, cada consulta em até ${LIMITE / 1000} s (RF48, RNF47)`
          : `Carga: PDF do relatório institucional de um período de 12 meses com ${USUARIOS} pessoas da coordenação ao mesmo tempo por ${DURACAO}, cada exportação em até ${LIMITE / 1000} s (RF49, RNF47)`,
      status: ok ? "passed" : "failed",
    });
  }
  const resumo = [
    "## Teste de carga (RNF47, indicadores operacionais e relatório institucional)",
    "",
    "| RNF | Operação | Requisições | Percentil 95 | Mais lenta | Limite | Resultado |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...linhas,
    "",
    `Usuários simultâneos: ${USUARIOS}. Duração: ${DURACAO}. Verificações aprovadas: ${Math.round((metrica("checks")?.values?.rate ?? 0) * 100)}%.`,
    "",
  ].join("\n");
  return {
    stdout: resumo,
    [__ENV.RELATORIO || "relatorio-testes/carga-rnf47.json"]: JSON.stringify({
      testResults: [{ assertionResults }],
    }),
    [__ENV.RESUMO || "relatorio-testes/carga-rnf47.md"]: resumo,
  };
}
