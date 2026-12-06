const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const {validate,transform}=require('./prepare.cjs');const src=fs.readFileSync(path.join(__dirname,'../source/scanner.html'),'utf8');const url='https://script.google.com/macros/s/TEST_ONLY/exec';assert.throws(()=>validate(''));assert.throws(()=>validate('https://example.com/exec'));assert.throws(()=>validate('https://script.google.com/macros/s/TEST/dev'));const s=transform(src,url);assert(s.includes('const FIXED_API='+JSON.stringify(url)));assert(!s.includes("API=$('endpoint').value.trim();"));assert(!s.includes("localStorage.setItem('SIHADIR_API',API)"));assert(s.includes('#config,#pwaInstall,#pwaUpdate{display:none!important}'));assert(s.includes("if(false&&'serviceWorker' in navigator"));console.log('8 assertions passed (configuration and transformation only).');
const {patchManifest}=require('./configure-android.cjs');const sample='<manifest><application android:icon="@mipmap/ic_launcher" android:roundIcon="@mipmap/ic_launcher_round" /></manifest>';const patched=patchManifest(sample);assert(patched.includes('android.permission.CAMERA'));assert(patched.includes('android:required="false"'));assert(patched.includes('android:icon="@drawable/situnas_icon"'));assert.equal(patchManifest(patched),patched);console.log('4 Android manifest assertions passed.');
const {versionCode,patchGradle}=require('./release-config.cjs');
assert.equal(require('../capacitor.config.json').appId,'id.sch.tunaskartini.situnas');
assert.equal(require('../package.json').build.appId,require('../capacitor.config.json').appId);
assert.equal(versionCode('1','1'),208020101);assert(versionCode('2','1')>versionCode('1','99'));assert(versionCode('1','2')>versionCode('1','1'));assert.throws(()=>versionCode('1','100'));assert.throws(()=>versionCode('x','1'));
const g='applicationId "id.sch.tunaskartini.situnas"\nversionCode 1\nversionName "1.0"';const pg=patchGradle(g,208020101);assert(pg.includes('versionCode 208020101'));assert(pg.includes('versionName "9.0.1"'));assert.throws(()=>patchGradle(g.replace('id.sch.tunaskartini.situnas','other.id'),1));assert.throws(()=>patchGradle('applicationId "id.sch.tunaskartini.situnas"',1));console.log('11 release configuration assertions passed.');

require('./native6-test.cjs');

require('./native7-test.cjs');

require('./native8-test.cjs');

require('./native81-test.cjs');

require('./native82-test.cjs');

require('./native83-test.cjs');

require('./native84-test.cjs');

require('./native85-test.cjs');

require('./native86-test.cjs');

require('./native90-library-test.cjs');
