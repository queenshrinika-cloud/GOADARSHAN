import fs from 'node:fs';
import path from 'node:path';
const root='.next/server/app';
const routes=['','goa-darshan-tours','north-goa-tour','south-goa-tour','north-south-goa-tour-packages','private-goa-tour','dudhsagar-tour','group-goa-sightseeing','pickup-points','fleet','booking-information','contact','goa-sightseeing-tours','dinner-cruise-goa','scuba-diving-goa','watersports-goa'];
let checked=0;const titles=new Set(),descriptions=new Set();
for(const route of routes){
 const file=path.join(root,(route||'index')+'.html');const html=fs.readFileSync(file,'utf8');
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];const desc=html.match(/<meta name="description" content="([^"]+)"/ )?.[1];
 if(!title||titles.has(title))throw Error('Missing/duplicate title: '+route);titles.add(title);
 if(!desc||descriptions.has(desc))throw Error('Missing/duplicate description: '+route);descriptions.add(desc);
 if((html.match(/<h1[ >]/g)||[]).length!==1)throw Error('Expected one h1: '+route);
 if(!html.includes('rel="canonical"'))throw Error('Missing canonical: '+route);
 if(!html.includes('tel:+917261960822')||!html.includes('wa.me/917261960822'))throw Error('Contact missing: '+route);
 if(/9011552922|9511231551|9168820213|9923655659/.test(html))throw Error('Old phone: '+route);
 for(const match of html.matchAll(/href="(\/(?!_next|images|icon)[^"?]*)"/g)){
  const [target,fragment]=match[1].split('#');if(target==='/sitemap.xml'||target==='/robots.txt')continue;
  const slug=target.replace(/^\/|\/$/g,'');if(!routes.includes(slug))throw Error('Unknown route '+target+' from '+route);
  if(fragment){const th=fs.readFileSync(path.join(root,(slug||'index')+'.html'),'utf8');if(!th.includes('id="'+fragment+'"'))throw Error('Broken anchor '+match[1]);}
  checked++;
 }
}
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml.body'),'utf8');if((sitemap.match(/<loc>/g)||[]).length!==routes.length)throw Error('Sitemap route count');
console.log(`PASS: ${routes.length} pages, unique titles/descriptions, one H1 each, canonical URLs, direct contacts, ${checked} internal links and sitemap.`);
