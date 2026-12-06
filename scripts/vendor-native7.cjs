/* Copy the existing web libraries into the native bundle at build time. */
const fs=require('node:fs'),path=require('node:path');
const assets=[
 ['https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js','html5-qrcode','html5-qrcode.min.js'],
 ['https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js','qrcodejs','qrcode.min.js'],
 ['https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js','jszip','dist/jszip.min.js'],
 ['https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js','xlsx','dist/xlsx.full.min.js']
];
function bundle(root){const www=path.join(root,'www'),vendor=path.join(www,'vendor');fs.mkdirSync(vendor,{recursive:true});let html=fs.readFileSync(path.join(www,'index.html'),'utf8');for(const [url,pkg,src] of assets){const from=path.join(root,'node_modules',pkg,src),name=pkg+'.js';if(!fs.existsSync(from))throw Error('Missing vendored library: '+from);if(!html.includes(url))throw Error('Missing expected library URL: '+url);fs.copyFileSync(from,path.join(vendor,name));html=html.replaceAll(url,'vendor/'+name);}fs.writeFileSync(path.join(www,'index.html'),html);console.log('Native browser libraries bundled locally.');}
module.exports={bundle,assets};
