/**
 * Recebe os contatos do formulário do site e grava em uma planilha do Google (gratuito).
 * Passo a passo completo no README.md, seção "Receber os contatos em uma planilha".
 */

// (Opcional) e-mail que recebe um aviso a cada novo contato. Deixe '' para não enviar.
var NOTIFY_EMAIL = '';

var HEADERS = ['Data/Hora', 'Nome', 'WhatsApp', 'Quem precisa de ajuda', 'Situação', 'Mensagem', 'Consentimento', 'Versão da política'];

// Evita que um texto começado por = + - @ seja interpretado como fórmula na planilha.
function safe(v) {
  v = String(v || '').slice(0, 1000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (!p.nome || !p.tel) return ContentService.createTextOutput('ignorado');

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }

  sh.appendRow([
    new Date(),
    safe(p.nome),
    safe(p.tel),
    safe(p.quem),
    safe(p.motivo),
    safe(p.msg),
    safe(p.consent),
    safe(p.versao)
  ]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(
      NOTIFY_EMAIL,
      'Novo contato pelo site: ' + safe(p.nome),
      'Nome: ' + safe(p.nome) + '\nWhatsApp: ' + safe(p.tel) + '\nQuem precisa de ajuda: ' + safe(p.quem) +
      '\nSituação: ' + safe(p.motivo) + '\nMensagem: ' + safe(p.msg)
    );
  }
  return ContentService.createTextOutput('ok');
}
