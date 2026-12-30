const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:900});await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(process.env.DEMO_URL||'http://127.0.0.1:3000');await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.locator('#cheer-again').waitFor({state:'visible'});
  const labels=new Set(),poses=new Set();
  for(let i=0;i<10;i++){
   await page.locator('#cheer-again').click();labels.add(await page.locator('#cheer-label').innerText());
   const state=await page.evaluate(()=>{
    const people=[...document.querySelectorAll('.friend')];
    const active=people.flatMap(e=>e.getAnimations());
    active.forEach(a=>{a.pause();a.currentTime=a.effect.getTiming().duration*.4;});
    const arms=people[0].querySelector('.arms-cheer');arms.getAnimations().forEach(a=>{a.pause();a.currentTime=a.effect.getTiming().duration*.4;});
    return {active:active.length,pose:getComputedStyle(people[0]).transform+'|'+getComputedStyle(arms).transform};
   });
   assert.equal(state.active,3);assert.notEqual(state.pose,'none|none');poses.add(state.pose);
   assert.equal(await page.locator('.score-stats').innerText(),'PAR\n3\nKAST\n2\nRESULTAT\n−1');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  }
  assert.equal(labels.size,10,'ten labels');assert.equal(poses.size,10,'ten visibly different body/arm poses');
  // A fresh click cancels the previous objects and visibly progresses over time.
  await page.locator('#cheer-again').click();
  await page.evaluate(()=>window.previousCheer=document.querySelector('.friend').getAnimations()[0]);
  await page.locator('#cheer-again').click();
  assert.equal(await page.evaluate(()=>window.previousCheer.playState),'idle');
  const before=await page.locator('.friend').first().evaluate(e=>getComputedStyle(e).transform);
  await page.waitForTimeout(240);
  assert.notEqual(await page.locator('.friend').first().evaluate(e=>getComputedStyle(e).transform),before);
  // Reduced motion suppresses automatic cheering, but the replay button explicitly opts in.
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.locator('#cheer-again').waitFor({state:'visible'});
  assert.equal(await page.locator('.friend').first().evaluate(e=>e.getAnimations().length),0);
  await page.locator('#cheer-again').focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('.friend').first().evaluate(e=>e.getAnimations().filter(a=>a.playState==='running').length),1);
  assert.equal(await page.locator('#cheer-again').evaluate(e=>e===document.activeElement),true);
  console.log(width,'10 distinct moving celebrations, replay, rapid clicks, keyboard and reduced-motion opt-in passed');
 }
 assert.deepEqual(errors,[]);await browser.close();
})();
