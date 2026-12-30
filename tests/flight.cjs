const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto(process.env.DEMO_URL||'http://127.0.0.1:3000');
  let previous=null;
  for(const progress of [.15,.4,.8,1]){
   await page.evaluate(p=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*p),progress);await page.waitForTimeout(100);
   const disc=await page.locator('#skive').boundingBox();assert.ok(disc.x>=0&&disc.x+disc.width<=width,`disc horizontal ${width}/${progress}`);assert.ok(disc.y>=0&&disc.y+disc.height<=900,`disc vertical ${width}/${progress}`);
   const position=await page.locator('#skive').getAttribute('transform');assert.notEqual(position,previous);previous=position;
  }
  assert.equal(await page.locator('#birdie').getAttribute('aria-hidden'),'false');
  assert.equal(await page.locator('#kast-hint').count(),0);assert.equal(await page.locator('.life-scene').count(),6);
  const cheers=[];for(let i=0;i<3;i++){await page.locator('#cheer-again').click();cheers.push(await page.locator('#cheer-label').innerText());assert.equal(await page.locator('.celebration-sparks circle').count(),24);assert.equal(await page.locator('.score-stats').innerText(),'PAR\n3\nKAST\n2\nRESULTAT\n−1');}assert.equal(new Set(cheers).size,3);assert.equal(await page.locator('#cheer-again').evaluate(e=>e===document.activeElement),true);

  // The disc follows scrolling without controls; reduced motion suppresses cheering animation.
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();assert.equal(await page.locator('#kast-valg').count(),0);assert.notEqual(await page.locator('#skive').evaluate(e=>getComputedStyle(e).display),'none');
  await page.evaluate(()=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*.5));await page.waitForTimeout(100);const disc=await page.locator('#skive').boundingBox();assert.ok(disc.y>=0&&disc.y<900);
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.waitForTimeout(100);assert.equal(await page.locator('.friend').first().evaluate(e=>getComputedStyle(e).animationName),'none');assert.match(await page.locator('#birdie').innerText(),/11/);assert.doesNotMatch(await page.locator('#birdie').innerText(),/Den satt/);assert.equal(await page.locator('.course-tree').count(),28);
  assert.doesNotMatch(await page.locator('.om').innerText(),/Jeg liker frisbee/);console.log(width,'visible disc, trees, hole 11, cheering and reduced motion passed');
 }
 assert.deepEqual(errors,[]);await browser.close();
})();
