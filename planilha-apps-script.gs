// Minhas Contas: guarda os dados do app na sua conta Google (Apps Script).
// Cole tudo isto num projeto do Apps Script e implante como App da Web.
function saida_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function doGet(){
  const p=PropertiesService.getScriptProperties(),n=+p.getProperty('n')||0;
  if(!n)return saida_({upd:0,data:null});
  let t='';for(let i=0;i<n;i++)t+=p.getProperty('c'+i);
  return saida_(JSON.parse(t));
}
function doPost(e){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const t=e.postData.contents,o=JSON.parse(t);
    if(!o||!o.data||!o.upd)return saida_({ok:0});
    const v={};let n=0;
    for(let i=0;i<t.length;i+=3000)v['c'+(n++)]=t.slice(i,i+3000);
    v.n=String(n);v.em=new Date().toISOString();
    PropertiesService.getScriptProperties().setProperties(v,true);
    return saida_({ok:1,upd:o.upd});
  }finally{lock.releaseLock()}
}
