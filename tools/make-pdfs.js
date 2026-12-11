// Builds pdf/how-things-work-<lang>.pdf from index.html (the How things work section, all items open).
// Run: node tools/make-pdfs.js  (from the guide folder; needs Playwright + Chromium)
const {chromium}=require('playwright');const path=require('path');
const root=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:760,height:1000}});
await p.route(/open-meteo/,r=>r.abort());
await p.goto('file://'+root+'/index.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));
await p.addStyleTag({content:`
 @page{size:Letter; margin:0.55in 0.6in 0.6in}
 html,body{background:#fff!important}
 body>*:not(main):not(.wrap){display:none!important}
 header,nav,.langs,.topbar,#toast,footer{display:none!important}
 main>*:not(#house), .wrap>*:not(#house){display:none!important}
 #house{display:block!important; border:0!important; padding:0!important; margin:0!important; background:#fff!important; box-shadow:none!important}
 #house .sharerow,#house .sharehint{display:none!important}
 #house details{break-inside:auto; border-top:1px solid #e8dfd0}
 #house summary{list-style:none; pointer-events:none; font-size:13px!important; padding:14px 0 6px!important; color:#0e3b43}
 #house summary::after{display:none!important}
 #house h4,.picrow,.pics2 figure,.signlist li,.adlist li{break-inside:avoid}
 #house h4{break-after:avoid}
 #house p,#house li{orphans:3; widows:3}
 /* one photo size everywhere: 150px wide, 4:3, captions the same width */
 #house .pics2{display:grid!important; grid-template-columns:repeat(3,150px)!important; gap:14px!important; max-width:none!important; margin:6px 0 12px!important}
 #house .picrow{display:grid!important; grid-template-columns:150px 1fr!important; gap:16px!important; align-items:start; margin:6px 0 12px!important}
 #house .pics2 img,#house .picrow img{width:150px!important; aspect-ratio:4/3!important; object-fit:cover}
 #house figcaption{font-size:9.5px!important; line-height:1.35!important; padding-top:4px!important; color:#55686c}
 #house .picrow>p,#house .pics2>p{margin:0!important}
 #house .pics2:has(.signlist){grid-template-columns:150px 1fr!important; gap:16px!important}
 #house .pics2:has(.signlist) img{aspect-ratio:3/4!important}
 #house .signlist{columns:2; column-gap:22px; margin:0!important; padding-left:16px!important; font-size:11px!important; line-height:1.45}
 #house .signlist li{margin:0 0 3px!important}
 #house p,#house li{font-size:12px!important; line-height:1.55!important}
 #house p.small{font-size:11px!important}
 #house details{padding-bottom:6px}
 #house .keep{break-inside:avoid}
 #house details:not(:first-of-type){break-inside:avoid}
 a.hl{color:inherit!important; text-decoration:none!important; border:0!important}
 .pdfhead{text-align:center; margin:0 0 18px}
 .pdfhead .k{font:600 10.5px/1.4 Montserrat,sans-serif; letter-spacing:.28em; color:#b08d57; text-transform:uppercase}
 .pdfhead h1{font:500 40px/1.1 'Cormorant Garamond',serif; color:#0e3b43; margin:8px 0 4px}
 .pdfhead .s{font:italic 500 17px 'Cormorant Garamond',serif; color:#55686c}
 .pdfhead .rule{width:60px; height:1px; background:#b08d57; margin:12px auto 0}
 .pdfmgr{margin-top:22px; padding-top:12px; border-top:1px solid #b08d57; text-align:center; font:500 11.5px/1.5 Montserrat,sans-serif; color:#0e3b43}
`});
// keep each photo block together with its heading and intro (e.g. pool rules heading + sign)
await p.evaluate(()=>{document.querySelectorAll('#house h4').forEach(h=>{const g=document.createElement('div');g.className='keep';h.before(g);let n=h;const items=[h];
  while((n=n.nextElementSibling)&&n.tagName!=='H4'&&items.length<3){items.push(n);if(n.matches('.pics2,.picrow'))break;}
  if(items.some(x=>x.matches('.pics2,.picrow')))items.forEach(x=>g.appendChild(x));else{g.remove();}});});
for(const l of ['en','es','pt','fr']){
  await p.evaluate(l=>{setLang(l);const d=T[l];const h=document.getElementById('house');
    h.querySelectorAll('details').forEach(x=>x.open=true);
    h.querySelector('.sk')&&(h.querySelector('.sk').style.display='none');h.querySelector('h2').style.display='none';
    document.querySelectorAll('.pdfhead,.pdfmgr').forEach(x=>x.remove());
    h.insertAdjacentHTML('afterbegin',`<div class="pdfhead"><div class="k">${d.kicker} · ${d.kicker2}</div><h1>${d.house_h}</h1><div class="s">${d.title}</div><div class="rule"></div></div>`);
    h.insertAdjacentHTML('beforeend',`<div class="pdfmgr">${d.pdf_mgr}</div>`);},l);
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))));
  await p.evaluate(()=>document.fonts.ready);
  await p.pdf({path:root+'/pdf/how-things-work-'+l+'.pdf',format:'Letter',printBackground:true,preferCSSPageSize:true});
  console.log('ok',l);
}
await b.close();})();
