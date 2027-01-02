import fs from 'node:fs';
const read=p=>fs.readFileSync('src/'+p,'utf8');
const write=(p,s)=>fs.writeFileSync('dist/'+p,s);
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
const parts=['engine','performance-ui','history','extras','tonal-ui','layers-ui','project-ui','gpu-ui','gpu16-ui','catalog-ui','geometry-ui','client','pwa-ui','device-ui'];
let app='const PRESETS='+JSON.stringify(JSON.parse(read('presets.json')))+';\n'+parts.map(p=>read(p+'.js')).join('\n');
app=app.replaceAll("'/engine/","'./engine/").replaceAll("'/thumb/","'./thumb/").replace('next.src=url;',"next.src=url.startsWith('/sample/')?'.'+url+'.jpg':url;").replaceAll("'/sw.js'","'./sw.js'").replaceAll("'/manifest.webmanifest'","'./manifest.webmanifest'").replace("getRegistration('/')","getRegistration('./')").replaceAll('Requiere conexión y acceso autorizado.','Requiere conexión.');
write('app.js',app);
write('index.html',read('page.html').replace(/(href|src)="\/(assets\/|manifest\.webmanifest|app\.js)/g,'$1="./$2').replace('Editor fotográfico lomográfico privado','Editor fotográfico lomográfico de procesamiento local'));
const manifest=JSON.parse(read('manifest.webmanifest'));manifest.id=manifest.scope=manifest.start_url='./';manifest.description=manifest.description.replace('privado','de procesamiento local');manifest.icons=manifest.icons.map(icon=>({...icon,src:'.'+icon.src}));write('manifest.webmanifest',JSON.stringify(manifest));
write('sw.js',read('sw.js').replace('private site:','public Pages edition:').replace('// Private site:', '// Public Pages edition:'));
write('pwa.js','// Installation is integrated in app.js.\n');
write('.nojekyll','');
for(const [a,b] of [['assets','assets'],['samples','sample'],['thumbs','thumb'],['engine','engine']])fs.cpSync('src/'+a,'dist/'+b,{recursive:true});

write('engine/classic-worker.js',read('engine.js')+'\nexport {render8Bands,histogram8Bands};\n');
