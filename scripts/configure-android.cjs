const fs=require('node:fs'), path=require('node:path');
const root=path.join(__dirname,'..');
function patchManifest(s){
  if(!s.includes('android.permission.CAMERA')) s=s.replace('</manifest>','    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>');
  if(!s.includes('android:icon='))throw Error('Android manifest icon missing');
  return s.replace(/android:icon="[^"]+"/,'android:icon="@drawable/situnas_icon"').replace(/android:roundIcon="[^"]+"/,'android:roundIcon="@drawable/situnas_icon"');
}
if(require.main===module){const base=path.join(root,'android/app/src/main');const p=path.join(base,'AndroidManifest.xml');fs.writeFileSync(p,patchManifest(fs.readFileSync(p,'utf8')));const d=path.join(base,'res/drawable-nodpi');fs.mkdirSync(d,{recursive:true});fs.copyFileSync(path.join(root,'source/icons/icon-512.png'),path.join(d,'situnas_icon.png'));}
module.exports={patchManifest};
