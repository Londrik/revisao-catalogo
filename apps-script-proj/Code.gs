// Google Apps Script — recebe as respostas da página de revisão e grava numa planilha.
// Como usar: veja LEIA-ME.md (passo a passo). Cole este código em Extensões > Apps Script de uma planilha nova.
const ABA = "Respostas";
const COLS = ["revisor","enviado_em","id","tipo","setor","nome","situacao_atual","tudo_certo","foto_errada","descricao_errada","preco_errado","gramatura_errada","tenho_a_foto","produto_novo","ignorar","texto","produto_ja_existe","cod_produto","descricao","link_foto","duplicado","nao_vai_entrar"];

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const dados = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById('174N08L1l78FeZ5zTh9RnempWkPCd61QZ2bhMkWJMt2E');
    const sh = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
    if (dados.acao === "apagar_teste" && dados.revisor === "_teste_playwright") {
      const vals = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues() : [];
      let removidas = 0;
      for (let i = vals.length - 1; i >= 0; i--) {
        if (String(vals[i][0]) === "_teste_playwright") { sh.deleteRow(i + 2); removidas++; }
      }
      return ContentService.createTextOutput(JSON.stringify({ok: true, removidas: removidas})).setMimeType(ContentService.MimeType.JSON);
    }
    const linhas = (dados.linhas || []).slice(0, 1000);
    if (sh.getLastRow() === 0) sh.appendRow(COLS);
    else if (sh.getLastColumn() < COLS.length) sh.getRange(1, 1, 1, COLS.length).setValues([COLS]);
    const existentes = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues() : [];
    const indice = {}; existentes.forEach((r, i) => indice[r[0] + "|" + r[2]] = i + 2);   // revisor|id -> linha
    linhas.forEach(l => {
      const valores = COLS.map(c => String(l[c] === undefined ? "" : l[c]).slice(0, 2000));
      const chave = l.revisor + "|" + l.id;
      if (indice[chave]) sh.getRange(indice[chave], 1, 1, COLS.length).setValues([valores]);   // reenvio atualiza
      else sh.appendRow(valores);
    });
    return ContentService.createTextOutput(JSON.stringify({ok: true, recebidas: linhas.length})).setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.acao === "listar") {
    const ss = SpreadsheetApp.openById('174N08L1l78FeZ5zTh9RnempWkPCd61QZ2bhMkWJMt2E');
    const sh = ss.getSheetByName(ABA);
    if (!sh || sh.getLastRow() <= 1) {
      return ContentService.createTextOutput(JSON.stringify({ok: true, total: 0, linhas: []})).setMimeType(ContentService.MimeType.JSON);
    }
    const data = sh.getDataRange().getValues();
    const headers = data[0].map(h => String(h).trim());
    const linhas = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0] && !row[2]) continue;
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = row[idx] === undefined || row[idx] === null ? "" : String(row[idx]); });
      linhas.push(obj);
    }
    return ContentService.createTextOutput(JSON.stringify({ok: true, total: linhas.length, linhas: linhas})).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput("ok");
}
