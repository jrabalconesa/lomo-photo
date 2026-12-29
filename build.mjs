import fs from 'node:fs';
fs.mkdirSync('dist',{recursive:true});
const presets=JSON.parse(fs.readFileSync('src/presets.json','utf8'));
if(presets.length!==30) throw new Error('Expected 30 recipes');
for(const [a,b] of [['page.html','index.html'],['demo.svg','demo.svg'],['logo.svg','logo.svg']])fs.copyFileSync('src/'+a,'dist/'+b);
const client='const PRESETS='+JSON.stringify(presets)+';\n'+['engine.js','extras.js','client.js'].map(x=>fs.readFileSync('src/'+x,'utf8')).join('\n');
fs.writeFileSync('dist/app.js',client);
fs.writeFileSync('dist/.nojekyll','');

fs.mkdirSync('dist/sample',{recursive:true});
for(const name of ['flores','retrato','paisaje','urbana','nocturna'])fs.copyFileSync('src/samples/'+name+'.jpg','dist/sample/'+name+'.jpg');

for(const name of ['manifest.webmanifest','pwa.js','sw.js'])fs.copyFileSync('src/'+name,'dist/'+name);
fs.cpSync('src/app-icons','dist/app-icons',{recursive:true});
