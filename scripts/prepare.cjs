const fs=require('node:fs'), path=require('node:path');
const root=path.join(__dirname,'..');
function validate(url){if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url))throw Error('SITUNAS_API harus URL deployment /exec asli.');return url;}
function transform(s,url){validate(url);const old="let API=localStorage.getItem('SIHADIR_API')||'';";if(!s.includes(old))throw Error('Source API tidak cocok');s=s.replace(old,'const FIXED_API='+JSON.stringify(url)+';let API=FIXED_API;').replace("API=$('endpoint').value.trim();","API=FIXED_API;").replace("localStorage.setItem('SIHADIR_API',API);",'').replace("if('serviceWorker' in navigator&&window.isSecureContext)","if(false&&'serviceWorker' in navigator&&window.isSecureContext)");return s.replace('</head>','<style>#config,#pwaInstall,#pwaUpdate{display:none!important}</style></head>').replace('V2.8.1 Ceria Pro','V8.6.0 Native Ceria Pro');}
if(require.main===module){const url=validate(process.env.SITUNAS_API||'');const out=path.join(root,'www');fs.mkdirSync(out,{recursive:true});fs.cpSync(path.join(root,'source','icons'),path.join(out,'icons'),{recursive:true});fs.writeFileSync(path.join(out,'index.html'),transform(fs.readFileSync(path.join(root,'source','scanner.html'),'utf8'),url));console.log('Native web bundle siap.');}
module.exports={validate,transform};

if(require.main===module)require('./vendor-native7.cjs').bundle(root);

if(require.main===module)require('./bundle-pdf.cjs');
