'use strict';
const LEAGUES=Object.fromEntries(WORLD_DATA.leagues.map(([id,name,country,conf,cup,flag])=>[id,{id,name,country,conf,cup,flag}]));
const CLUBS=WORLD_DATA.clubs, CLUB_MAP=Object.fromEntries(CLUBS.map(c=>[c.id,c]));
const PLAYER_MAP=Object.fromEntries(WORLD_DATA.players.map(p=>[p[0],p]));
const ROSTERS=Object.fromEntries(CLUBS.map(c=>[c.id,[]]));
for(const p of WORLD_DATA.players) ROSTERS[p[2]].push(p);
const GROUPS=Object.fromEntries(Object.keys(LEAGUES).map(id=>[id,CLUBS.filter(c=>c.league===id).map(c=>c.id)]));
const EU={UCL:'UEFA Champions League',UEL:'UEFA Europa League',UECL:'UEFA Conference League'};
const CUPS=Object.fromEntries(Object.values(LEAGUES).filter(l=>l.cup).map(l=>['cup-'+l.id,{name:l.cup,league:l.id}]));
CUPS['cup-EFL']={name:'EFL Cup',league:'GB1'};
CUPS['cup-PTL']={name:'Taça da Liga',league:'PO1'};
CUPS['cup-SCL']={name:'Scottish League Cup',league:'SC1'};
CUPS['cup-JLC']={name:'J.League Cup',league:'JAP1'};
const SUPERS={'super-GB1':{name:'FA Community Shield',league:'GB1'},'super-ES1':{name:'Supercopa de España',league:'ES1'},'super-L1':{name:'DFL-Supercup',league:'L1'},'super-IT1':{name:'Supercoppa Italiana',league:'IT1'},'super-FR1':{name:'Trophée des Champions',league:'FR1'},'super-UEFA':{name:'UEFA Super Cup'}};
const leagueNames=(id)=>LEAGUES[id]?.name||CUPS[id]?.name||SUPERS[id]?.name||EU[id]||id;
const zero=()=>({p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0});
const tableFor=ids=>Object.fromEntries(ids.map(id=>[id,zero()]));
function rankTable(t){return Object.keys(t).sort((a,b)=>{let x=t[a],y=t[b];return y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||clubPower(b)-clubPower(a)||a.localeCompare(b)})}
function roundRobin(source){const ids=source.slice(),out=[];for(let r=0;r<ids.length-1;r++){let pairs=[];for(let i=0;i<ids.length/2;i++){let a=ids[i],b=ids[ids.length-1-i];pairs.push((i===0?r%2:i%2)?[b,a]:[a,b])}out.push(pairs);ids.splice(1,0,ids.pop())}return out}
function leagueSchedule(id){const first=roundRobin(GROUPS[id]),reverse=first.map(r=>r.map(([a,b])=>[b,a]));let all=first.concat(reverse);if(id==='ARG1')return first;if(id==='MLS1')return first.concat(reverse.slice(0,5));if(['SC1','C1'].includes(id))return all.concat(first);if(['A1','DK1'].includes(id))return all.concat(first.slice(0,10));if(id==='GR1')return all.concat(first.slice(0,4));if(id==='BE1')return all.concat(first.slice(0,8));return all}
const SCHEDULES=Object.fromEntries(Object.keys(GROUPS).map(id=>[id,leagueSchedule(id)]));
const CALENDAR=[{type:'super',i:0}];
for(let i=0;i<38;i++){
 CALENDAR.push({type:'league',i});
 if([1,5,9,13,17].includes(i)){CALENDAR.push({type:'cup',i:[1,5,9,13,17].indexOf(i)});CALENDAR.push({type:'extra',i:[1,5,9,13,17].indexOf(i)});}
 if([2,4,6,8,10,12,15,18].includes(i))CALENDAR.push({type:'eu',i:[2,4,6,8,10,12,15,18].indexOf(i)});
 if([20,24,28,32,36].includes(i))CALENDAR.push({type:'ko',i:[20,24,28,32,36].indexOf(i)});
}
const maxRound=CALENDAR.length, WIN_START=CALENDAR.findIndex(e=>e.type==='league'&&e.i===19)+1, WIN_END=WIN_START+5;
function transferOpen(){return state.round>maxRound||(state.round>=WIN_START&&state.round<=WIN_END)}
function shuffled(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function seeded(id,previous){return previous?.tables?.[id]?rankTable(previous.tables[id]):GROUPS[id].slice().sort((a,b)=>clubPower(b)-clubPower(a))}
function participants(previous){const ls=Object.keys(LEAGUES).filter(id=>LEAGUES[id].conf==='UEFA'), ranks=Object.fromEntries(ls.map(id=>[id,seeded(id,previous)])),out={UCL:[],UEL:[],UECL:[]},used=new Set();
 for(const code of Object.keys(EU)){
  const add=(id,n)=>{let choices=ranks[id].filter(x=>!used.has(x)).slice(0,n);for(let x of choices)if(out[code].length<36){out[code].push(x);used.add(x)}};
  for(let id of ls)add(id,code==='UCL'&&ls.indexOf(id)<5?4:code==='UEL'&&ls.indexOf(id)<5?3:2);
  while(out[code].length<36){let before=out[code].length;for(let id of ls)add(id,1);if(out[code].length===before)break}
 }
 return out;
}
function createWorld(previous=null){
 const tables=Object.fromEntries(Object.entries(GROUPS).map(([id,ids])=>[id,tableFor(ids)]));
 const cups=Object.fromEntries(Object.entries(CUPS).map(([id,c])=>[id,{alive:shuffled(GROUPS[c.league]),winner:null,last:[],history:[]}]));
 const europe=Object.fromEntries(Object.entries(participants(previous)).map(([id,ids])=>{let clubs=shuffled(ids);return[id,{clubs,table:tableFor(clubs),alive:[],winner:null,last:[],history:[]}]}));
 const supers={};
 for(const [id,s] of Object.entries(SUPERS)){
  let a,b;
  if(s.league){let r=seeded(s.league,previous);a=r[0];b=previous?.cups['cup-'+s.league]?.winner||r[1];if(a===b)b=r[1]}
  else{a=previous?.europe.UCL.winner||seeded('ES1',previous)[0];b=previous?.europe.UEL.winner||seeded('GB1',previous)[0];if(a===b)b=seeded('IT1',previous)[0]}
  supers[id]={alive:[a,b],winner:null,last:[],history:[]};
 }
 return {tables,cups,europe,supers,playerStats:{},statsPartial:false,formPower:Object.fromEntries(CLUBS.map(c=>[c.id,+(Math.random()*3-1.5).toFixed(2)]))};
}
function recordInto(t,a,b,gf,ga){let x=t[a],y=t[b];x.p++;y.p++;x.gf+=gf;x.ga+=ga;y.gf+=ga;y.ga+=gf;if(gf>ga){x.w++;y.l++;x.pts+=3}else if(gf<ga){y.w++;x.l++;y.pts+=3}else{x.d++;y.d++;x.pts++;y.pts++}}
function bracketPairs(ids,target){let n=Math.min(ids.length-target,Math.floor(ids.length/2));if(n<0)n=0;return Array.from({length:n},(_,i)=>[ids[2*i],ids[2*i+1]])}
function knockoutPairs(e,i){if(e.winner)return[];if(i===0){let r=rankTable(e.table);return Array.from({length:8},(_,j)=>[r[8+j],r[23-j]])}if(i===1){let top=rankTable(e.table).slice(0,8);return top.map((id,j)=>[id,e.alive[j]])}return bracketPairs(e.alive,e.alive.length/2)}
function eventGames(w,round){
 let event=CALENDAR[round-1];if(!event)return[];let {type,i}=event,games=[];
 const add=(comp,pairs,stage='')=>{for(let [a,b] of pairs)if(a&&b)games.push({a,b,comp,stage,type})};
 if(type==='league')for(let id of Object.keys(LEAGUES))add(id,SCHEDULES[id][i]||[],'Vòng '+(i+1));
 if(type==='cup'||type==='extra')for(let [id,c] of Object.entries(w.cups)){if(!c.winner&&(['cup-EFL','cup-PTL','cup-SCL','cup-JLC'].includes(id)===(type==='extra')))add(id,bracketPairs(c.alive,2**(4-i)),['Vòng sơ loại','Vòng 1/8','Tứ kết','Bán kết','Chung kết'][i])}
 if(type==='super')for(let [id,c] of Object.entries(w.supers))if(!c.winner)add(id,[c.alive],'Chung kết');
 if(type==='eu')for(let [id,e] of Object.entries(w.europe)){if(i<(id==='UECL'?6:8))add(id,roundRobin(e.clubs)[i],'League phase '+(i+1))}
 if(type==='ko')for(let [id,e] of Object.entries(w.europe))add(id,knockoutPairs(e,i),['Play-off','Vòng 1/8','Tứ kết','Bán kết','Chung kết'][i]);
 return games;
}
function aiScore(a,b,w=state?.world){let d=clubPower(a,w)-clubPower(b,w);return [Math.min(8,poisson(clamp(1.42*Math.exp(d*.048),.30,3.7))),Math.min(8,poisson(clamp(1.10*Math.exp(-d*.048),.25,3.5)))]}

function processEvent(w,round,player=null){
 const games=eventGames(w,round),event=CALENDAR[round-1],batches={};
 for(const g of games){let [gf,ga]=player&&[g.a,g.b].includes(state.club)?(g.a===state.club?[player.gf,player.ga]:[player.ga,player.gf]):aiScore(g.a,g.b,w);
  trackFixture(w,g,gf,ga,player&&[g.a,g.b].includes(state.club)?player:null);
  if(g.type==='league'){recordInto(w.tables[g.comp],g.a,g.b,gf,ga);continue}
  if(g.type==='eu'){recordInto(w.europe[g.comp].table,g.a,g.b,gf,ga);continue}
  let winner=gf===ga?(Math.random()<.5?g.a:g.b):gf>ga?g.a:g.b;
  if(player&&[g.a,g.b].includes(state.club)&&gf===ga){player.penaltyWinner=winner;player.log?.push('Luân lưu: '+CLUB_MAP[winner].name+' thắng.')}
  (batches[g.comp]??=[]).push({...g,gf,ga,winner});
 }
 for(let [id,rows] of Object.entries(batches)){
  let c=w.cups[id]||w.supers[id]||w.europe[id];c.last=rows;c.history.push(...rows);
  let winners=rows.map(r=>r.winner),played=new Set(rows.flatMap(r=>[r.a,r.b]));
  c.alive=event.type==='ko'?winners:c.alive.filter(x=>!played.has(x)).concat(winners);
  if(c.alive.length===1&&!(event.type==='ko'&&event.i===0)){c.winner=c.alive[0];award(leagueNames(id),c.winner,id)}
 }
}
function advanceToFixture(){
 while(state.round<=maxRound&&!nextFixture()){processEvent(state.world,state.round);payToRound(state.round+1);state.round++;}
 if(state.round>=WIN_START&&!state.midOffers){state.midOffers=true;if(state.round<=WIN_END)generateOffers()}
 if(state.round>maxRound&&!state.seasonDone){state.seasonDone=true;finishSeason();generateOffers()}
}
