// The published STRUCTURA cover in the 5:8 format of the series, for rows with the other EF Editions covers.
// node cover_series.js <2_SOURCES of the publication package>  writes series.png. Same drawing and lettering, more of the same lattice.
const {chromium}=require('playwright'),fs=require('fs');S=process.argv[2];(async()=>{
const f=n=>fs.readFileSync(S+'/fonts/'+n).toString('base64');
const css=[['DM Mono','DMMono-Regular.ttf'],['Onest','Onest-Regular.ttf'],['DMS Text','DMSText-Regular.ttf']].map(([n,p])=>`@font-face{font-family:"${n}";src:url(data:font/ttf;base64,${f(p)})}`).join('');
let s=fs.readFileSync(S+'/covers/cover_en.svg','utf8');const r=(a,b,n=1)=>{const c=s.split(a).length-1;if(c!==n)throw a+' '+c;s=s.split(a).join(b)};
r('viewBox="0 0 1000 1301" width="1000" height="1301"','viewBox="0 0 1000 1600" width="1000" height="1600"');
r('width="1000.00" height="1301.00"','width="1000.00" height="1600.00"');
r('<rect x="0" y="470" width="1000" height="900"/>','<rect x="0" y="500" width="1000" height="1100"/>');
r('<g transform="translate(0,-250)">','<g transform="translate(0,0)">');
r('y="854.30"','y="1153.30"');
r('y="62.0" font-family="DM Mono" font-weight="400" font-size="15" letter-spacing="0.75"','y="55" font-family="DM Mono" font-weight="400" font-size="19" letter-spacing="0.95"',2);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1600},deviceScaleFactor:1.92});
await p.setContent(`<style>${css}body{margin:0}svg{display:block}</style>`+s);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'series.png'});await b.close()})()
