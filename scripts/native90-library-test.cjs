const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'../source/scanner.html'),'utf8');
const scripts=[...src.matchAll(/<script(?:\s+type="text\/javascript")?>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
for(const x of scripts)new vm.Script(x);
const marker=(name)=>{const hits=scripts.filter(x=>x.includes(name));assert.equal(hits.length,1,name);return hits[0];};
const data=JSON.parse(src.match(/<script type="application\/json" id="s9libraryData">([\s\S]*?)<\/script>/)[1]);
const context=vm.createContext({module:{exports:{}}});vm.runInContext(marker('/* SITUNAS_LIBRARY_90 */'),context);const lib=context.module.exports;vm.runInContext(marker('/* SITUNAS_UNIFIED_CHAT_90 */'),context);const ai=context.module.exports;
const old=scripts.filter(x=>!['/* SIT82:','/* SIT83:','/* SIT84:','/* SIT85:','/* SIT86:','/* SITUNAS_'].some(m=>x.includes(m))||x.includes('SITUNAS_FAMILY_NATIVE_1'));
// The core studio script is self-contained in headless mode together with the original AI helpers.
const studioIndex=scripts.findIndex(x=>x.includes('const S7=(()=>'));
assert.ok(studioIndex>=0);const c=vm.createContext({module:{exports:{}}});vm.runInContext(scripts[studioIndex],c);const studio=c.module.exports.S7;assert.ok(studio);
let n=0;const check=(f)=>{f();n++};
check(()=>assert.equal(data.version,'9.0.1'));
for(const [k,size] of Object.entries({templates:227,modules:100,originalDaily:240,originalWeekly:48,references:29})){check(()=>assert.equal(data[k].length,size));check(()=>assert.equal(new Set(data[k].map(x=>x.id)).size,size));}
check(()=>assert.equal(data.modules.filter(x=>x.group==='A').length,50));check(()=>assert.equal(data.modules.filter(x=>x.group==='B').length,50));check(()=>assert.equal(data.modules.flatMap(x=>x.days).length,500));check(()=>assert.equal(new Set(data.modules.flatMap(x=>x.days).map(x=>x.activity)).size,250));
check(()=>assert(data.references.every(x=>x.active===false)));
check(()=>assert.equal(lib.classify('Pustaka'),'catalog'));check(()=>assert.equal(lib.classify('Buat RPPH TK B tema tanaman'),'modules'));check(()=>assert.equal(lib.classify('Template buku induk'),'templates'));check(()=>assert.equal(lib.classify('Regulasi BOSP'),'references'));check(()=>assert.equal(lib.classify('Hapus rapor'),'') );check(()=>assert.equal(lib.classify('Berapa siswa aktif'),'') );
check(()=>assert(lib.search(data,'modules','Buat RPPH TK B tema tanaman').length>0));check(()=>assert(lib.search(data,'modules','Buat RPPH TK B tema tanaman').every(x=>x.group==='B')));check(()=>assert(lib.search(data,'references','regulasi BOSP').some(x=>x.id==='REG-11')));check(()=>assert(lib.search(data,'templates','template buku induk').length>0));
check(()=>assert.equal(ai.route('hapus data siswa'),'protected'));check(()=>assert.equal(ai.route('berapa siswa aktif?'),'live'));check(()=>assert.equal(ai.route('audit MONEV',true),'monev'));check(()=>assert.equal(ai.route('ringkas dokumen PDF',true),'files'));check(()=>assert.equal(ai.route('bandingkan dokumen',true),'compare'));
check(()=>assert(src.includes('window.s90KnowledgeLookup=question=>')));check(()=>assert(src.includes('/* SITUNAS_FAMILY_STRUCTURED_1 */')));check(()=>assert(!src.includes('id="sitParentForms"')));check(()=>assert.equal((src.match(/id="s9libraryData"/g)||[]).length,1));
check(()=>assert.equal(new Set(data.templates.map(t=>t.body.join('\n'))).size,227));
check(()=>assert(data.templates.every(t=>t.body.length===2&&t.body.every(v=>typeof v==='string'&&v.length>55)&&t.review.length>40&&t.contentType)));
check(()=>assert(data.templates.every(t=>Object.keys(t.values).length===t.fields.length&&t.fields.every(k=>typeof t.values[k]==='string'&&t.values[k].trim()))));
check(()=>assert(data.templates.every(t=>t.tables.every(tb=>tb.rowStatus&&tb.rows.length>0&&tb.rows.every(row=>row.length===tb.columns.length&&row.every(x=>typeof x==='string'&&x.trim()))))));
check(()=>assert.equal(data.templates.flatMap(t=>t.tables).filter(tb=>tb.rowStatus.startsWith('Butir')).length,75));
check(()=>assert.equal(data.templates.flatMap(t=>t.tables).filter(tb=>tb.rowStatus.startsWith('Butir')).reduce((n,t)=>n+t.rows.length,0),349));
check(()=>assert.equal(lib.search(data,'templates','X-001')[0].id,'X-001'));
check(()=>assert.equal(lib.search(data,'templates','Template X-080').length,1));
check(()=>assert.equal(lib.classify('Template RPPH'),'templates'));
check(()=>assert.equal(lib.classify('Daftar 227 template'),'templateCatalog'));
check(()=>assert.equal(lib.search(data,'templates','Template RPPH')[0].id,'T-RPPH'));
check(()=>assert.equal(lib.search(data,'templates','Template Aturan BOSP')[0].id,'T-ATURAN'));
check(()=>assert.equal(data.templates.find(t=>t.id==='X-080').tables[0].rows.length,20));
check(()=>assert(data.templates.find(t=>t.id==='X-080').tables[0].rows.every(r=>r[3]==='Belum diperiksa'&&r[4]==='[Skor manual]')));
check(()=>assert(lib.plain(lib.blocks(data.templates.find(t=>t.id==='T-RPPH'),'templates')).includes('180 menit')));
check(()=>assert(lib.plain(lib.blocks(data.templates.find(t=>t.id==='X-029'),'templates')).includes('PERTANYAAN 3')));
check(()=>assert(data.templates.every(t=>!lib.plain(lib.blocks(t,'templates')).includes('........................................................................'))));
check(()=>assert(src.includes('Isi / edit dokumen')&&src.includes('Tambah baris tabel')));
let docs=0;for(const k of ['templates','modules','originalDaily','originalWeekly','references'])for(const item of data[k]){let bs=lib.blocks(item,k);try{studio.validate(bs);let xml=studio.docXML(bs,{paper:'F4',school:data.school});assert(xml.includes('w:w="11906" w:h="18709"'));assert(xml.includes('DRAF'));}catch(e){throw new Error(k+'/'+item.id+': '+e.message)}docs++;}
for(const item of data.modules){for(let day=0;day<5;day++){let b=lib.blocks(item,'modules','day',day);studio.validate(b);assert(lib.plain(b).includes('180 menit'));docs++;}}
console.log(`${n} V9.0 checks; ${docs} document variants passed validation and/or F4 XML generation; ${scripts.length} executable inline scripts parsed.`);
