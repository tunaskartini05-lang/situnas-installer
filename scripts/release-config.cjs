const fs=require('node:fs');const path=require('node:path');
const pkg=require('../package.json');const cap=require('../capacitor.config.json');
function versionCode(run,attempt){if(!/^\d+$/.test(String(run))||!/^\d+$/.test(String(attempt)))throw Error('Invalid run number');const r=Number(run),a=Number(attempt);if(r<1||r>10000000||a<1||a>99)throw Error('Run number out of range');return 208020000+r*100+a;}
function patchGradle(s,code){if(!s.includes('applicationId "'+cap.appId+'"')&&!s.includes("applicationId '"+cap.appId+"'"))throw Error('Package ID mismatch');if(!/\bversionCode\s+\d+/.test(s)||!/\bversionName\s+["'][^"']+["']/.test(s))throw Error('Gradle version fields missing');return s.replace(/\bversionCode\s+\d+/,`versionCode ${code}`).replace(/\bversionName\s+["'][^"']+["']/,`versionName "${pkg.version}"`);}
if(require.main===module){const p=path.join(__dirname,'../android/app/build.gradle');fs.writeFileSync(p,patchGradle(fs.readFileSync(p,'utf8'),versionCode(process.env.GITHUB_RUN_NUMBER,process.env.GITHUB_RUN_ATTEMPT)));}
module.exports={versionCode,patchGradle};
