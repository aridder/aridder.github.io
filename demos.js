'use strict';
{
 const $=id=>document.getElementById(id);
 const all=selector=>[...document.querySelectorAll(selector)];
 const text=(id,value)=>$(id).textContent=value;
 const pressed=(selector,key,value)=>all(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));

 // Expand the same live miniature, preserving its state and avoiding duplicate IDs.
 const dialog=$('demo-dialog');let activeDemo=null,placeholder=null,returnFocus=null;
 all('[data-expand]').forEach(button=>button.addEventListener('click',()=>{
  returnFocus=button;activeDemo=button.closest('.demo');placeholder=document.createComment('demo position');activeDemo.before(placeholder);
  text('demo-dialog-title',activeDemo.querySelector('.demo-top b').textContent);activeDemo.classList.add('expanded');$('demo-dialog-body').append(activeDemo);
  document.body.classList.add('demo-open');dialog.showModal();$('close-demo').focus();
 }));
 $('close-demo').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{if(activeDemo){activeDemo.classList.remove('expanded');placeholder.replaceWith(activeDemo);activeDemo=null;}document.body.classList.remove('demo-open');returnFocus?.focus({preventScroll:true});});

 // ID Studio: local illustrative lifecycle; no identity or cryptographic operations.
 let studioState='draft';
 function studioStep(step){pressed('[data-studio-step]','studioStep',step);all('[data-studio-pane]').forEach(p=>p.hidden=p.dataset.studioPane!==step);}
 function studioRender(){document.querySelector('.studio-demo').dataset.state=studioState;text('studio-title',$('studio-type').value);text('studio-status',{draft:'Utkast',issued:'Utstedt',revoked:'Tilbaketrukket'}[studioState]);$('studio-type').disabled=studioState!=='draft';$('studio-issue').disabled=studioState!=='draft';$('studio-revoke').disabled=studioState!=='issued';}
 all('[data-studio-step]').forEach(b=>b.addEventListener('click',()=>studioStep(b.dataset.studioStep)));
 $('studio-type').addEventListener('change',studioRender);
 $('studio-next').addEventListener('click',()=>studioStep('issue'));
 $('studio-issue').addEventListener('click',()=>{studioState='issued';studioRender();studioStep('check');text('studio-feedback','Eksempelbeviset er utstedt til Ada. Prøv nå en kontroll.');});
 $('studio-check').addEventListener('click',()=>text('studio-feedback',studioState==='issued'?'Simulert kontroll: Beviset er utstedt og ikke trukket tilbake. Ada kan bruke det.':studioState==='revoked'?'Simulert kontroll: Beviset er trukket tilbake og kan ikke lenger brukes.':'Simulert kontroll: Dette er et utkast. Utsted eksempelbeviset først.'));
 $('studio-revoke').addEventListener('click',()=>{studioState='revoked';studioRender();text('studio-feedback','Eksempelbeviset er trukket tilbake. Prøv kontrollen igjen.');});
 $('studio-reset').addEventListener('click',()=>{studioState='draft';$('studio-type').value='Medlemsbevis';studioRender();studioStep('create');text('studio-feedback','Velg type og følg beviset fra utkast til kontroll.');});studioRender();

 // Kraft: a deliberately small fictional system, with generation AND a grid limit.
 const built=new Set();let scenario='winter';
 const scenarios={winter:{name:'−8 °C · Høyt forbruk',need:100,wind:34,solar:4},summer:{name:'19 °C · Sol og lavere forbruk',need:78,wind:12,solar:38},calm:{name:'2 °C · Lite vind',need:90,wind:2,solar:10}};
 function power(){const c=scenarios[scenario],production=64+(built.has('hydro')?26:0)+(built.has('wind')?c.wind:0)+(built.has('solar')?c.solar:0),limit=built.has('grid')?125:85,delivered=Math.min(production,limit,c.need),coverage=Math.round(delivered/c.need*100);
  text('map-weather',c.name);$('grid-production').innerHTML=`${production} <small>MW</small>`;$('grid-demand').innerHTML=`${c.need} <small>MW</small>`;$('grid-coverage').innerHTML=`${coverage} <small>%</small>`;$('grid-meter').style.width=coverage+'%';$('grid-signal').classList.toggle('balanced',coverage===100);
  text('grid-investments',`${built.size} tiltak valgt · Nettgrense ${limit} MW`);
  const message=coverage===100?'Behovet er dekket. Prøv et annet vær for å teste systemet.':production>limit&&limit<c.need?`Nettet er flaskehalsen. Du produserer ${production} MW, men nettet kan bare levere ${limit}.`:`Mangler ${c.need-delivered} MW. Prøv å kombinere kraftkilder og nett.`;
  text('grid-feedback',message);document.querySelector('.energy-map').dataset.weather=scenario;document.querySelector('.energy-map').classList.toggle('is-balanced',coverage===100);
  all('[data-build]').forEach(b=>{const enabled=built.has(b.dataset.build);b.setAttribute('aria-pressed',String(enabled));b.querySelector('span').textContent=enabled?'✓':'+';});
 }
 all('[data-build]').forEach(b=>b.addEventListener('click',()=>{built.has(b.dataset.build)?built.delete(b.dataset.build):built.add(b.dataset.build);power();}));
 all('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{scenario=b.dataset.scenario;pressed('[data-scenario]','scenario',scenario);power();}));
 $('grid-reset').addEventListener('click',()=>{built.clear();scenario='winter';pressed('[data-scenario]','scenario',scenario);power();});power();

 // Sumro: match, explain a mismatch, and undo.
 let matched=false;
 $('match-button').addEventListener('click',()=>{
  if(matched){matched=false;$('match').disabled=false;text('match-button','Koble bilag');text('match-note','Venter på bilag');text('account-count','1 av 2 avstemt');text('sumro-left','1 post');text('match-feedback','Koblingen er angret. Prøv igjen.');document.querySelector('.ledger-row.pending').classList.remove('matched');return;}
  if($('match').value!=='43'){text('match-feedback',$('match').value?'Beløpet stemmer ikke. Finn bilaget på 1 240 kr.':'Velg et bilag først.');return;}
  matched=true;$('match').disabled=true;text('match-button','Angre kobling');text('match-note','Bilag 43 · Avstemt');text('account-count','2 av 2 avstemt');text('sumro-left','Alt avstemt');text('match-feedback','Strømbetalingen er koblet. Avvik: 0 kr.');document.querySelector('.ledger-row.pending').classList.add('matched');
 });

 // Medro: one shared state across agenda, patient response, and note workflow.
 let visit='jonas',confirmation='pending',noteSigned=false;
 function clinicTab(tab){pressed('[data-clinic-tab]','clinicTab',tab);all('[data-clinic-pane]').forEach(p=>p.hidden=p.dataset.clinicPane!==tab);}
 function clinic(){text('clinic-follow-count',confirmation==='confirmed'?'0':'1');text('clinic-note-count',noteSigned?'0':'1');
  const patients={ada:['Ada Berg',noteSigned?'Notat signert':'Notat mangler','Konsultasjonen er gjennomført. Følg opp notatet fra samme arbeidsflate.'],jonas:['Jonas Eide',confirmation==='confirmed'?'Bekreftet':confirmation==='change'?'Ønsker ny tid':'Venter svar',confirmation==='confirmed'?'Pasienten har bekreftet. Videotimen står i timeboken.':confirmation==='change'?'Pasienten ønsker en annen tid. Behandleren kan følge opp forespørselen.':'Videotimen er foreslått. Pasienten har ikke svart ennå.'],mina:['Mina Haug','Bekreftet','Oppfølging kl. 13.00. Pasienten har bekreftet avtalen.']};
  const [name,status,copy]=patients[visit];text('visit-name',name);text('visit-status',status);text('visit-copy',copy);text('visit-action',visit==='ada'?'Åpne notatet':visit==='jonas'?'Se oppfølging':'Se dagens avtaler');$('visit-action').disabled=visit==='mina';
  pressed('[data-visit]','visit',visit);$('jonas-dot').classList.toggle('done',confirmation==='confirmed');
 }
 all('[data-clinic-tab]').forEach(b=>b.addEventListener('click',()=>clinicTab(b.dataset.clinicTab)));
 all('[data-visit]').forEach(b=>b.addEventListener('click',()=>{visit=b.dataset.visit;clinic();}));
 $('visit-action').addEventListener('click',()=>clinicTab(visit==='ada'?'note':'follow'));
 function patient(value){confirmation=value;$('patient-confirm').setAttribute('aria-pressed',String(value==='confirmed'));$('patient-change').setAttribute('aria-pressed',String(value==='change'));text('patient-feedback',value==='confirmed'?'Timen er bekreftet. Se at «venter svar» blir 0 i oversikten.':'Ønsket om ny tid vises nå i timeboken.');clinic();}
 $('patient-confirm').addEventListener('click',()=>patient('confirmed'));$('patient-change').addEventListener('click',()=>patient('change'));
 $('sign-note').addEventListener('click',()=>{if(noteSigned){noteSigned=false;$('clinic-note').readOnly=false;text('note-status','Utkast');text('sign-note','Signer eksempelnotatet');text('note-feedback','Demoen er nullstilt. Notatet kan redigeres igjen.');}else{if(!$('clinic-note').value.trim()){text('note-feedback','Skriv et notat før du signerer eksempelet.');return;}noteSigned=true;$('clinic-note').readOnly=true;text('note-status','Signert');text('sign-note','Nullstill eksempelet');text('note-feedback','Eksempelnotatet er markert signert av Liv Strand. Oversikten er oppdatert.');}clinic();});clinic();

 // Sveiv: the event, volunteers, members, finances and messaging are connected.
 let volunteer=null,scanned=false;
 function clubTab(tab){pressed('[data-club-tab]','clubTab',tab);all('[data-club-pane]').forEach(p=>p.hidden=p.dataset.clubPane!==tab);}
 all('[data-club-tab]').forEach(b=>b.addEventListener('click',()=>clubTab(b.dataset.clubTab)));
 all('[data-club-go]').forEach(b=>b.addEventListener('click',()=>clubTab(b.dataset.clubGo)));
 const members=[{name:'Ada Solheim',role:'Medlem',paid:false},{name:'Liv Strand',role:'Styret · Frivillig',paid:true},{name:'Emil Berg',role:'Medlem · Frivillig',paid:false},{name:'Ola Vik',role:'Frivillig',paid:true}];
 function memberSearch(){const query=$('member-search').value.toLocaleLowerCase('nb');const hits=members.filter(m=>(m.name+' '+m.role).toLocaleLowerCase('nb').includes(query));$('member-results').replaceChildren();$('member-empty').hidden=hits.length>0;hits.forEach(m=>{const row=document.createElement('div');row.className='member-row';const avatar=document.createElement('span');avatar.className='person-avatar';avatar.textContent=m.name.split(' ').map(n=>n[0]).join('');const person=document.createElement('div'),name=document.createElement('b'),role=document.createElement('small');name.textContent=m.name;role.textContent=m.role;person.append(name,role);const status=document.createElement('span');status.className='member-status '+(m.paid?'paid':'unpaid');status.textContent=m.paid?'Betalt':'Ubetalt';row.append(avatar,person,status);$('member-results').append(row);});}
 all('[data-people-view]').forEach(b=>b.addEventListener('click',()=>{const view=b.dataset.peopleView;pressed('[data-people-view]','peopleView',view);$('club-volunteers').hidden=view!=='volunteers';$('club-members').hidden=view!=='members';}));$('member-search').addEventListener('input',memberSearch);memberSearch();
 $('volunteer-assign').addEventListener('click',()=>{volunteer=volunteer?null:$('volunteer-name').value;$('volunteer-name').disabled=!!volunteer;text('club-vol-count',volunteer?'8/8':'7/8');text('club-task-count',volunteer?'3 av 3 klart':'2 av 3 klart');text('vol-check',volunteer?'✓':'!');$('vol-check').classList.toggle('pending',!volunteer);text('vol-task-label',volunteer?'Alle fylt':'1 ledig');text('volunteer-assign',volunteer?'Frigi vakta':'Ta vakta');text('volunteer-feedback',volunteer?`${volunteer} tar inngangen. Alle vaktene er fylt! Se oversikten.`:'Vakta er ledig igjen.');text('club-feedback',volunteer?'Alle vaktene er fylt. Nå kan dere konsentrere dere om konserten.':'Én vakt er fortsatt ledig.');});
 $('scan-ticket').addEventListener('click',()=>{if(scanned){text('club-feedback','Disse billettene er allerede brukt. Ingen telles to ganger.');return;}scanned=true;text('attendance','63 av 84 har kommet');text('scan-ticket','Skann på nytt');text('club-feedback','To gjester er sjekket inn. Innslippet er oppdatert.');});
 $('dues-reminder').addEventListener('click',()=>{$('club-audience').value='dues';$('club-message').value='Hei! En liten påminnelse om årets kontingent. Takk for at du er med i Fjordvik kulturlag.';$('club-message-preview').hidden=true;clubTab('message');});
 $('club-preview').addEventListener('click',()=>{const audience=$('club-audience').selectedOptions[0].textContent;const body=$('club-message').value.trim();const box=$('club-message-preview');box.replaceChildren();const title=document.createElement('b');title.textContent=body?'Til: '+audience:'Skriv en beskjed først.';box.append(title);if(body){const content=document.createElement('p');content.textContent=body;box.append(content);}box.hidden=false;});
 ['club-audience','club-message'].forEach(id=>$(id).addEventListener('input',()=>{$('club-message-preview').hidden=true;}));

 // Heat Planner: shared room, hour and comfort state, with an honest example curve.
 let room='living';const adjustments={living:0,bath:0};
 const heatBase=[21,21,21.5,22,21.8,21.4,21,21,21];const targets=[21,21,22,22,20.5,20.5,21,21,21];
 const heatModes=['Komfort','Komfort','Forvarming','Forvarming','Sparer','Sparer','Sparer','Komfort','Komfort'];
 const heatCopy=['Følger ønsket temperatur.','Følger ønsket temperatur før pristoppen.','Varmes litt ekstra mens strømmen er billigere.','Lagrer varme før de dyrere timene.','Senker målet mens rommet holder på varmen.','Bruker lagret varme gjennom pristoppen.','Pristoppen er snart over. Temperaturen er nær komfortmålet.','Tilbake til vanlig oppvarming etter pristoppen.','Følger ønsket temperatur resten av kvelden.'];
 const number=n=>n.toLocaleString('nb-NO',{minimumFractionDigits:1,maximumFractionDigits:1});
 function heat(){const hour=+$('heat-hour').value,i=hour-12,offset=(room==='bath'?2:0)+adjustments[room];text('heat-room-name',(room==='bath'?'Badet':'Stua')+' · Eksempelplan');text('heat-temp',number(heatBase[i]+offset)+'°');text('heat-mode',heatModes[i]);text('heat-explanation',heatCopy[i]);text('heat-time',hour+'.00');$('heat-hour').setAttribute('aria-valuetext',`${hour}.00, ${heatModes[i]}, ${number(heatBase[i]+offset)} grader`);$('heat-marker').setAttribute('x1',i*35);$('heat-marker').setAttribute('x2',i*35);text('heat-adjustment','Komfortmål: '+number(21+offset)+' °C');
  const y=t=>82-(t-18)*9;const paths=document.querySelectorAll('.heat-plot svg path');let target=`M0 ${y(targets[0]+offset)}`;for(let j=1;j<9;j++)target+=`H${j*35}V${y(targets[j]+offset)}`;paths[1].setAttribute('d',target);let curve=`M0 ${y(heatBase[0]+offset)}`;for(let j=1;j<9;j++){const mid=j*35-17.5;curve+=`C${mid} ${y(heatBase[j-1]+offset)} ${mid} ${y(heatBase[j]+offset)} ${j*35} ${y(heatBase[j]+offset)}`;}paths[2].setAttribute('d',curve);
 }
 $('heat-hour').addEventListener('input',heat);all('[data-heat-room]').forEach(b=>b.addEventListener('click',()=>{room=b.dataset.heatRoom;pressed('[data-heat-room]','heatRoom',room);heat();}));
 function comfort(delta){adjustments[room]=Math.max(-2,Math.min(2,adjustments[room]+delta));heat();} $('heat-cold').addEventListener('click',()=>comfort(.5));$('heat-warm').addEventListener('click',()=>comfort(-.5));heat();

 // Landscape: the shape changes as well as the label; no geographic accuracy claimed.
 const epochs=[['1,1 milliarder år siden','Berget blir til','Gamle fjellkjeder er en del av historien til berggrunnen.',[90,55,22,60,12,48,35,75,100]],['420 millioner år siden','Kontinenter kolliderer','En stor fjellkjede reiser seg. Seinere slites den ned.',[75,28,45,10,38,65,25,60,90]],['20 000 år siden','Et land under isen','Isen beveger seg og former dalene under seg.',[60,55,72,120,75,58,100,65,90]],['I dag','Spor etter isen','Dype daler og fjorder ligger igjen etter at isen har smeltet.',[60,55,72,120,75,58,100,65,90]]];
 function landPath(points,offset,close=true){const ys=points.map(y=>Math.min(153,y+offset));let d=`M0 ${ys[0]}`;for(let i=1;i<ys.length;i++){const x=i*35,m=x-17.5;d+=`C${m} ${ys[i-1]} ${m} ${ys[i]} ${x} ${ys[i]}`;}return d+(close?'V155H0Z':'');}
 function geology(){const i=+$('geo-range').value,[time,name,copy,points]=epochs[i];text('geo-time',time);text('geo-name',name);text('geo-description',copy);text('geo-chapter',`0${i+1} / 04`);$('geo-range').setAttribute('aria-valuetext',time+': '+name);$('geo-far').setAttribute('d',landPath(points,-32));$('geo-back').setAttribute('d',landPath(points,-13));$('geo-front').setAttribute('d',landPath(points,12));$('geo-strata').setAttribute('d',landPath(points,28,false)+landPath(points,39,false));$('geo-ice').setAttribute('d','M0 36C70 18 175 10 280 35V155H0Z');$('geo-ice').setAttribute('opacity',i===2?'.9':'0');$('geo-sea').setAttribute('opacity',i===3?'.9':'0');pressed('[data-epoch]','epoch',String(i));}
 $('geo-range').addEventListener('input',geology);all('[data-epoch]').forEach(b=>b.addEventListener('click',()=>{$('geo-range').value=b.dataset.epoch;geology();}));geology();

 // Recall remains silent: only fictitious project metadata is shown.
 let recallType='all',selectedSound=null;
 const library=[{name:'Varm bass',project:'Sommernatt.flp',plugin:'Sytrus',type:'Synth-oppsett',tag:'bass'},{name:'Bass med klang',project:'Demo 14.flp',plugin:'3x Osc',type:'Mixerkjede',tag:'bass'},{name:'Dyp subbass',project:'Kjeller.flp',plugin:'Sytrus',type:'Synth-oppsett',tag:'bass'},{name:'Myke akkorder',project:'Sommernatt.flp',plugin:'FLEX',type:'Pattern',tag:'akkorder'},{name:'Støvete trommer',project:'Demo 9.flp',plugin:'FPC',type:'Pattern',tag:'trommer'}];
 function selectSound(item){selectedSound=item;const box=$('recall-detail');box.replaceChildren();const title=document.createElement('strong');title.textContent=item.name;const details=document.createElement('small');details.textContent=`${item.type} · ${item.project}`;const chips=document.createElement('div');chips.className='sound-chain';(item.type==='Mixerkjede'?[item.plugin,'EQ','Romklang']:[item.plugin,item.type]).forEach(t=>{const chip=document.createElement('span');chip.textContent=t;chips.append(chip);});box.append(title,details,chips);all('.recall-result').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sound===item.name)));$('recall-related').disabled=false;}
 function search(){const q=$('recall-search').value.trim().toLocaleLowerCase('nb');const hits=library.filter(item=>(recallType==='all'||item.type===recallType)&&Object.values(item).join(' ').toLocaleLowerCase('nb').includes(q)).slice(0,3);$('recall-results').replaceChildren();$('recall-empty').hidden=hits.length>0;hits.forEach((item,index)=>{const b=document.createElement('button');b.className='recall-result';b.dataset.sound=item.name;b.setAttribute('aria-pressed','false');const wave=document.createElement('span');wave.className='recall-wave';wave.setAttribute('aria-hidden','true');for(let i=0;i<9;i++){const bar=document.createElement('i');bar.style.height=(8+(i*13+index*7)%22)+'px';wave.append(bar);}const label=document.createElement('span'),name=document.createElement('b'),file=document.createElement('small');name.textContent=item.name;file.textContent=item.project;label.append(name,file);b.append(wave,label);b.addEventListener('click',()=>selectSound(item));$('recall-results').append(b);});if(hits.length)selectSound(hits[0]);else{selectedSound=null;$('recall-detail').textContent='';$('recall-related').disabled=true;}}
 all('[data-recall-type]').forEach(b=>b.addEventListener('click',()=>{recallType=b.dataset.recallType;pressed('[data-recall-type]','recallType',recallType);search();}));$('recall-search').addEventListener('input',search);$('recall-related').addEventListener('click',()=>{if(!selectedSound)return;$('recall-search').value=selectedSound.project;recallType='all';pressed('[data-recall-type]','recallType','all');search();});search();
}
