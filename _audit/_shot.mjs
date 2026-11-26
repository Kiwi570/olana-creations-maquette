import { chromium } from 'playwright';
const b = await chromium.launch(); 
for (const [w,h,n] of [[1280,900,'d'],[390,844,'m']]) { const p = await b.newPage({viewport:{width:w,height:h}}); await p.goto('file://'+process.argv[2]); await p.waitForTimeout(500); await p.screenshot({path:`/tmp/dir-${n}.png`, fullPage:true}); }
await b.close();
