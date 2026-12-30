const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});const p=await b.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
for(const width of [320,390,768,1440]){
 await p.setViewportSize({width,height:1000});await p.goto(process.env.DEMO_URL||'http://127.0.0.1:3000');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width);
 assert.equal(await p.locator('.project-kind').count(),7);
 for(const project of await p.locator('.project-card,#p-kraft').all()){
  const correct=await project.evaluate(e=>e.children[0].classList.contains('project-intro')&&!!e.querySelector('.demo'));assert.equal(correct,true);
 }
 await p.locator('#disc-spin').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('#disc-spin').evaluate(e=>e.getAnimations().some(a=>a.playState==='running')),true);
 await p.locator('#cabin-lights').click();assert.equal(await p.locator('#cabin-lights').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('.cabin-window').first().evaluate(e=>getComputedStyle(e).fill),'rgb(239, 203, 121)');
 await p.locator('#cabin-lights').click();assert.equal(await p.locator('#cabin-lights').getAttribute('aria-pressed'),'false');
 await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await p.locator('#cheer-again').click();assert.equal(await p.locator('#birdie #cheer-again').count(),0);assert.match(await p.locator('#cheer-label').innerText(),/2\/10/);
 const button=await p.locator('#cheer-again').boundingBox(),people=await p.locator('.course-friends').boundingBox();assert.ok(button.y+button.height<=people.y+8,'button above people');assert.ok(button.x>=0&&button.x+button.width<=width,'button in viewport');
 const overlaps=await p.evaluate(()=>{const r=document.querySelector('.crowd-controls').getBoundingClientRect();return [...document.querySelectorAll('.contact-person a')].filter(a=>{const t=a.getBoundingClientRect();return t.right>r.left&&t.left<r.right&&t.bottom>r.top&&t.top<r.bottom}).map(a=>a.textContent)});assert.deepEqual(overlaps,[],'no contact overlap');
 if(width===390||width===1440){await p.locator('footer').screenshot({path:`/workspace/scratch/screenshots/crowd-controls-${width}.png`});await p.locator('.rutenett').screenshot({path:`/workspace/scratch/screenshots/projects-separated-${width}.png`});}
 console.log(width,'project introductions, disc spin, cabin lights and nearby cheer control passed');
}
assert.deepEqual(errors,[]);await b.close();})();
