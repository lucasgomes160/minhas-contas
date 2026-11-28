// Minhas Contas: guarda os dados do app nesta planilha.
// Cole tudo isto em Extensões > Apps Script, salve e implante como App da Web.
function aba_(){const p=SpreadsheetApp.getActiveSpreadsheet();return p.getSheetByName('dados')||p.insertSheet('dados')}
function saida_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function doGet(){
  const sh=aba_(),n=sh.getLastRow();
  if(!n)return saida_({upd:0,data:null});
  const t=sh.getRange(1,1,n,1).getValues().map(r=>String(r[0]).slice(1)).join('');
  return saida_(JSON.parse(t));
}
function doPost(e){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const t=e.postData.contents,o=JSON.parse(t);
    if(!o||!o.data||!o.upd)return saida_({ok:0});
    const sh=aba_(),partes=[];
    for(let i=0;i<t.length;i+=40000)partes.push(['x'+t.slice(i,i+40000)]);
    sh.clear();sh.getRange(1,1,partes.length,1).setValues(partes);
    sh.getRange('B1').setValue('Atualizado em '+new Date().toLocaleString('pt-BR'));
    return saida_({ok:1,upd:o.upd});
  }finally{lock.releaseLock()}
}
