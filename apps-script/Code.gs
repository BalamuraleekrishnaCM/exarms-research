function authorize_(){const email=Session.getActiveUser().getEmail().trim().toLowerCase();const allowed=(PropertiesService.getScriptProperties().getProperty('ALLOWED_EMAILS')||'').toLowerCase().split(',').map(s=>s.trim());if(!email||!allowed.includes(email))throw new Error('Access denied');return email;}
function doGet(){try{authorize_();return HtmlService.createHtmlOutputFromFile('Index').setTitle('EXARMS Research');}catch(e){return HtmlService.createHtmlOutput('Access denied. Sign in with an approved Google account.');}}
function getResearch(){
 authorize_();
 const id=PropertiesService.getScriptProperties().getProperty('SHEET_ID');
 if(!id)throw new Error('Configuration missing');
 const ss=SpreadsheetApp.openById(id);
 // Explicit allowlist: never expose arbitrary or newly created private worksheets.
 const tabs=['Products & Devices','Publications','News & Media','Emerging Technology','Patents & Trials','Competitor Benchmark 2026','Search Log','EXARMS Feature Backlog','Engineering Blockers'];
 return tabs.map(name=>{
 const s=ss.getSheetByName(name);
 if(!s)return {name,headers:[],rows:[],missing:true};
 const [headers,...rows]=s.getDataRange().getDisplayValues();
 return {name,headers,rows:rows.filter(r=>r.some(v=>String(v).trim()))};
 });
}