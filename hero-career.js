'use strict';
// Player identity, progression, real-club presentation, match report and career stories.
const ATTR_GROUPS={
 pace:{name:'Tốc độ',keys:['acceleration','sprint','agility']},
 shoot:{name:'Dứt điểm',keys:['finishing','longShots','shotPower','volleys','penalties','heading']},
 pass:{name:'Chuyền bóng',keys:['shortPass','longPass','vision','crossing','curve','freeKick']},
 dribble:{name:'Kỹ thuật',keys:['control','dribbling','balance','reactions','composure']},
 defend:{name:'Phòng ngự',keys:['interceptions','marking','standingTackle','slidingTackle','defPosition']},
 physical:{name:'Thể chất & tâm lý',keys:['strength','stamina','jumping','aggression','attackPosition','workRate']},
 keeper:{name:'Thủ môn',keys:['gkDiving','gkHandling','gkKicking','gkReflex','gkPosition']}
};
const ATTR={acceleration:'Tăng tốc',sprint:'Tốc độ tối đa',agility:'Nhanh nhẹn',finishing:'Dứt điểm',longShots:'Sút xa',shotPower:'Lực sút',volleys:'Vô lê',penalties:'Penalty',heading:'Đánh đầu',shortPass:'Chuyền ngắn',longPass:'Chuyền dài',vision:'Tầm nhìn',crossing:'Tạt bóng',curve:'Độ xoáy',freeKick:'Đá phạt',control:'Khống chế bóng',dribbling:'Rê bóng',balance:'Thăng bằng',reactions:'Phản ứng',composure:'Bình tĩnh',interceptions:'Cắt đường chuyền',marking:'Kèm người',standingTackle:'Tắc bóng đứng',slidingTackle:'Xoạc bóng',defPosition:'Chọn vị trí phòng ngự',strength:'Sức mạnh',stamina:'Thể lực bền',jumping:'Bật nhảy',aggression:'Quyết liệt',attackPosition:'Chọn vị trí tấn công',workRate:'Năng suất',gkDiving:'Bay người',gkHandling:'Bắt bóng',gkKicking:'Phát bóng',gkReflex:'Phản xạ GK',gkPosition:'Chọn vị trí GK'};
const TRAITS=[
 ['cannon','Nã đại bác','💥',{longShots:90,shotPower:90},'Sút xa và lực sút tăng hiệu quả; mở hành động Nã đại bác.'],
 ['clinical','Sát thủ vòng cấm','🎯',{finishing:90,composure:85,attackPosition:85},'Tăng khả năng chuyển hóa cơ hội trong vòng cấm.'],
 ['curve','Chuyên gia cứa lòng','↪',{curve:88,finishing:85,control:82},'Mở cú cứa lòng chính xác hơn từ góc hẹp.'],
 ['freeKick','Bậc thầy đá phạt','✦',{freeKick:90,curve:88,shotPower:82},'Mở lựa chọn đá phạt trực tiếp khi có cơ hội.'],
 ['aerial','Không chiến','▲',{heading:88,jumping:90,strength:82},'Tăng hiệu quả đánh đầu và tranh bóng bổng.'],
 ['architect','Kiến trúc sư','◈',{vision:90,shortPass:90,composure:85},'Chọc khe chính xác và tạo cơ hội kiến tạo.'],
 ['switch','Phất bóng siêu hạng','↗',{longPass:90,vision:85},'Tăng tỷ lệ chuyền dài và phát động phản công.'],
 ['cross','Thợ tạt bóng','⌁',{crossing:90,curve:85},'Tạt bóng nguy hiểm, tăng cơ hội ghi bàn cho đồng đội.'],
 ['magician','Ảo thuật gia','★',{dribbling:90,control:90,agility:88},'Tăng tỷ lệ qua người, mở đột phá kỹ thuật.'],
 ['jet','Tốc độ bùng nổ','⚡',{acceleration:90,sprint:90},'Đột phá nhanh, giảm hao thể lực khi rê bóng.'],
 ['wall','Bức tường thép','🛡',{marking:88,standingTackle:90,interceptions:88},'Tăng tỷ lệ cướp bóng, giảm nguy cơ đối thủ ghi bàn.'],
 ['clean','Xoạc bóng hoàn hảo','◆',{slidingTackle:90,defPosition:88},'Mở xoạc bóng chuẩn xác, tăng khả năng ngăn tấn công.'],
 ['engine','Động cơ không mỏi','∞',{stamina:93,workRate:90},'Hồi thêm thể lực và giảm hao sức khi thi đấu.'],
 ['clutch','Bản lĩnh phút cuối','♛',{composure:90,reactions:88},'Tăng cơ hội thành công từ phút 73.'],
 ['cat','Phản xạ mèo','✋',{gkReflex:90,gkDiving:90},'Thủ môn tăng tỷ lệ cứu thua.'],
 ['safeHands','Đôi tay thép','◉',{gkHandling:90,gkPosition:88},'Thủ môn bắt bóng chắc chắn, hạn chế bóng bật ra.']
];
const TRAIT_MAP=Object.fromEntries(TRAITS.map(x=>[x[0],x]));
const COMP_IDS={UCL:'cl',UEL:'el',UECL:'ucol', 'super-UEFA':'usc','cup-GB1':'fac','cup-EFL':'cgb','cup-ES1':'cdr','cup-L1':'dfb','cup-IT1':'cit','cup-FR1':'cfr','cup-PO1':'poc','cup-PTL':'poli','cup-TR1':'trp','cup-NL1':'nlp','cup-BE1':'bep','cup-SC1':'sfa','cup-SCL':'scl','cup-GR1':'grp','cup-A1':'ofb','cup-C1':'scc','cup-DK1':'dkp','cup-SA1':'sauc','cup-BRA1':'bra','cup-ARG1':'arpa','cup-JAP1':'japc','cup-JLC':'jplc','super-GB1':'gbcs','super-L1':'dfl','super-IT1':'sci','super-ES1':'suc','super-FR1':'frch'};
const cdn='https://img.a.transfermarkt.technology/';
const cdn2='https://tmssl.akamaized.net/images/';
function badge(c,mini=false){return '<div class="badgeclub '+(mini?'mini':'')+'" title="'+escapeHTML(c.name)+'"><span class="crest-fallback">'+escapeHTML(c.short)+'</span><img src="'+cdn+'wappen/big/'+c.id+'.png" data-backup="'+cdn2+'wappen/head/'+c.id+'.png" alt="" loading="lazy" referrerpolicy="no-referrer"></div>'}
function compLogo(id){let tid=LEAGUES[id]?id.toLowerCase():COMP_IDS[id];if(!tid)return '';return '<img class="comp-logo" src="'+cdn+'logo/medium/'+tid+'.png" data-backup="'+cdn2+'logo/normal/'+tid+'.png" alt="" loading="lazy" referrerpolicy="no-referrer">'}
document.addEventListener('error',e=>{let el=e.target;if(el.tagName!=='IMG')return;if(el.dataset.backup){let url=el.dataset.backup;delete el.dataset.backup;el.src=url}else el.remove()},true);
function meanAttrs(keys,s=state){return keys.reduce((sum,k)=>sum+s.attributes[k],0)/keys.length}
function syncSkills(s){for(let [key,g] of Object.entries(ATTR_GROUPS))if(key!=='keeper')s.skills[key]=Math.round(meanAttrs(g.keys,s));if(s.position==='GK'){s.skills.defend=Math.round(meanAttrs(ATTR_GROUPS.keeper.keys,s));s.skills.pass=Math.round((s.attributes.gkKicking+s.attributes.shortPass+s.attributes.longPass)/3)}}
function ovr(){if(state.position==='GK')return Math.round(meanAttrs(ATTR_GROUPS.keeper.keys)*.8+meanAttrs(ATTR_GROUPS.physical.keys)*.12+state.attributes.reactions*.08);return Math.round(Object.keys(SKILLS).reduce((sum,k,i)=>sum+state.skills[k]*WEIGHTS[state.position][i],0))}
function hasTrait(id){return !!state&&state.traits.includes(id)}
function unlockedBy(s,t){return Object.entries(t[3]).every(([k,n])=>s.attributes[k]>=n)}
function unlockTraits(){for(let t of TRAITS)if(!hasTrait(t[0])&&unlockedBy(state,t)){state.traits.push(t[0]);news('✦','Đã mở kỹ năng ẩn: '+t[1]+'!');toast('Mở khóa '+t[1]+'!')}}
function validReports(s){
 try{return Array.isArray(s.results)&&s.results.every(r=>{let v=r.report;if(!v)return true;const n=x=>Number.isFinite(x)&&x>=0&&x<=100000;return typeof r.stage==='string'&&v.detail&&Object.keys(matchMetrics()).every(k=>n(v.detail[k]))&&n(v.goals)&&n(v.assists)&&v.mvp&&typeof v.mvp.name==='string'&&Object.hasOwn(CLUB_MAP,v.mvp.team)&&n(v.mvp.rating)&&Array.isArray(v.lineups)&&v.lineups.length===2&&v.lineups.every(x=>Array.isArray(x)&&x.length<=11&&x.every(p=>typeof p.name==='string'&&typeof p.pos==='string'&&Object.hasOwn(CLUB_MAP,p.team)&&n(p.goals)&&n(p.assists)&&n(p.rating)))&&Array.isArray(v.goalLog)&&v.goalLog.every(g=>n(g.minute)&&typeof g.name==='string'&&Object.hasOwn(CLUB_MAP,g.team)&&typeof g.assist==='string')&&Array.isArray(v.log)&&v.log.every(x=>typeof x==='string')&&['possession','shots','onTarget','passes','corners','fouls','xg'].every(k=>Array.isArray(v.team?.[k])&&v.team[k].length===2&&v.team[k].every(n));})}catch{return false}
}
function validCustom(s){
 const n=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
 return typeof s.name==='string'&&s.name.trim().length>0&&s.name.length<=45&&typeof s.nation==='string'&&s.nation.length<=35&&n(s.height,145,210)&&n(s.weight,40,115)&&['Phải','Trái','Hai chân'].includes(s.foot)&&Array.isArray(s.traits)&&s.traits.every(k=>Object.hasOwn(TRAIT_MAP,k))&&Array.isArray(s.celebrations)&&s.celebrations.every(x=>typeof x.name==='string'&&Object.hasOwn(CLUB_MAP,x.club))&&Array.isArray(s.eventHistory)&&(!s.pendingEvent||Object.hasOwn(EVENTS,s.pendingEvent.id))&&n(s.mvpCount,0,100000)&&n(s.seasonMvp,0,1000)&&n(s.seasonClean,0,1000)&&n(s.lastEventAt,0,100000);
}
function makeCareer(d){
 let pos=Object.hasOwn(POS,d.position)?d.position:'CAM', attributes={},base=d.start==='talent'?67:59;
 Object.entries(ATTR_GROUPS).forEach(([group,g],i)=>g.keys.forEach(k=>{
  let w=WEIGHTS[pos][i]||0;let shift=group==='keeper'?(pos==='GK'?9:-29):pos==='GK'?(group==='physical'||group==='pass'?-2:-17):(w-1/6)*36;
  attributes[k]=clamp(Math.round(base+shift+rng(-4,4)),25,88);
 }));
 let s={version:VERSION,playerId:'custom',name:d.name.trim(),nation:d.nation.trim(),age:Number(d.age),number:Number(d.number),position:pos,height:Number(d.height),weight:Number(d.weight),foot:d.foot,club:d.club,attributes,skills:{},traits:[],season:1,round:1,energy:100,morale:75,reputation:d.start==='talent'?12:5,money:2500,level:1,xp:0,points:5,trained:false,rested:false,injury:0,stats:totals(),career:totals(),byComp:{},world:createWorld(),form:[],results:[],news:[{icon:'✦',msg:'Bạn vừa ký hợp đồng với '+club(d.club).name+'. Hãy viết câu chuyện của riêng mình.',season:1,round:1}],offers:[],history:[],trophies:[],assets:[],contract:2,retired:false,midOffers:false,seasonDone:false,celebrations:[],pendingEvent:null,eventHistory:[],lastEventAt:0,mvpCount:0,seasonMvp:0,seasonClean:0};
 syncSkills(s);return s;
}
function trainingView(){
 let groups=Object.entries(ATTR_GROUPS).filter(([id])=>state.position==='GK'||id!=='keeper').sort(([a],[b])=>state.position==='GK'?(a==='keeper'?-1:b==='keeper'?1:0):0);
 let attrs=groups.map(([id,g])=>'<section class="card"><div class="attribute-head"><h3>'+g.name+'</h3><span class="tag lime">'+Math.round(meanAttrs(g.keys))+'</span></div>'+g.keys.map(k=>'<div class="attribute-row"><div><span>'+ATTR[k]+'</span><div class="bar limebar"><div style="width:'+state.attributes[k]+'%"></div></div></div><strong>'+state.attributes[k]+'</strong>'+btn('+1','upgrade:'+k,'btn-sm',state.points<1||state.attributes[k]>=99||state.retired)+'</div>').join('')+btn(state.trained?'Đã tập vòng này':'Tập nhóm +1','train:'+id,'btn-block ghost',state.trained||state.energy<22||state.injury>0||state.retired||state.round>maxRound||g.keys.every(k=>state.attributes[k]>=99))+'</section>').join('');
 let visibleTraits=TRAITS.filter(t=>state.position==='GK'?['cat','safeHands','switch','engine','clutch'].includes(t[0]):!['cat','safeHands'].includes(t[0]));
 let traits=visibleTraits.map(t=>'<div class="trait '+(hasTrait(t[0])?'unlocked':'')+'"><span class="tag '+(hasTrait(t[0])?'green':'')+'">'+(hasTrait(t[0])?'Đã mở':'Khóa')+'</span><h3>'+t[2]+' '+t[1]+'</h3><p>'+t[4]+'</p>'+Object.entries(t[3]).map(([key,req])=>'<div class="metric-top"><span>'+ATTR[key]+'</span><b class="'+(state.attributes[key]>=req?'green':'muted')+'">'+state.attributes[key]+' / '+req+'</b></div>').join('')+'</div>').join('');
 return header('Phát triển cầu thủ','Từng chỉ số làm thay đổi hiệu quả hành động. Tích lũy XP và tự chọn hướng phát triển.')+'<div class="stats-grid">'+stat('OVR',ovr())+stat('Cấp độ',state.level)+stat('Điểm kỹ năng',state.points)+stat('Kỹ năng ẩn',state.traits.length+'/'+visibleTraits.length)+'</div><section class="card" style="margin-bottom:15px">'+cardHead('Thể trạng & tập luyện','<span class="tag">'+(state.trained?'Đã tập':'Còn 1 buổi')+'</span>')+metric('Thể lực',state.energy,'limebar')+metric('Tiến độ XP',state.xp/xpNeed()*100)+'<p class="muted">Mỗi trận được tập một nhóm (+1 mỗi thuộc tính), tiêu hao 12 thể lực, +30 XP. Dùng điểm kỹ năng để cộng riêng từng chỉ số.</p><br>'+btn('Nghỉ ngơi +30','rest','primary',state.rested||state.retired||state.round>maxRound)+'</section><div class="grid cols2">'+attrs+'</div><br><section class="card">'+cardHead('Kỹ năng ẩn','<span class="tag gold">Mở tự động khi đủ điều kiện</span>')+'<div class="traits-grid">'+traits+'</div></section>'
}
function train(k){let g=ATTR_GROUPS[k];if(!g||state.trained||state.energy<22||state.injury||state.retired||state.round>maxRound||g.keys.every(k=>state.attributes[k]>=99))return;state.trained=true;state.energy-=12;for(let a of g.keys)state.attributes[a]=Math.min(99,state.attributes[a]+1);syncSkills(state);addXP(30);unlockTraits();news('↗','Hoàn thành giáo án '+g.name+'.');commit('Tập luyện hoàn tất.')}
function upgrade(k){if(!Object.hasOwn(ATTR,k)||state.retired||!state.points||state.attributes[k]>=99)return;state.points--;state.attributes[k]++;syncSkills(state);unlockTraits();commit(ATTR[k]+' +1')}
let setupLeague='GB1',setupClub='985';
function setupPreview(){let c=club($('setupClub').value);$('clubPreview').innerHTML='<div class="badge-row">'+badge(c)+'<div><h3>'+escapeHTML(c.name)+'</h3><p class="muted">'+compLogo(c.league)+escapeHTML(LEAGUES[c.league].name)+'</p><p>Đồng đội: '+ROSTERS[c.id].slice().sort((a,b)=>b[6]-a[6]).slice(0,3).map(p=>escapeHTML(p[1])).join(', ')+'</p></div></div>'}
function refreshSetup(){let l=$('setupLeague'),t=$('setupClub');setupLeague=l.value;let ids=GROUPS[setupLeague].slice().sort((a,b)=>club(a).name.localeCompare(club(b).name));if(!ids.includes(setupClub))setupClub=ids[0];t.innerHTML=ids.map(id=>opt(id,club(id).name,id===setupClub)).join('');setupPreview()}
function openNew(){
 $('modalRoot').innerHTML='<div class="overlay"><section class="modal setup-modal wide" role="dialog" aria-modal="true" aria-label="Tạo cầu thủ riêng"><div class="caps lime">WORLD CAREER · V3</div><h2>VIẾT CÂU CHUYỆN CỦA BẠN</h2><p>Tạo cầu thủ của riêng bạn, gia nhập đội bóng có cầu thủ thật.</p><form id="newForm"><div class="row2"><div class="field"><label for="pname">Tên cầu thủ</label><input name="name" id="pname" required maxlength="45" placeholder="Ví dụ: Paul Neal"></div><div class="field"><label for="pnation">Quốc tịch</label><input name="nation" id="pnation" required maxlength="35" value="Việt Nam"></div></div><div class="row2"><div class="field"><label for="playerAge">Tuổi</label><select id="playerAge" name="age">'+[16,17,18,19,20,21,22,23].map(x=>opt(x,x+' tuổi',x===18)).join('')+'</select></div><div class="field"><label for="playerPos">Vị trí</label><select id="playerPos" name="position">'+Object.entries(POS).map(([k,v])=>opt(k,k+' · '+v,k==='CAM')).join('')+'</select></div></div><div class="row2"><div class="field"><label for="playerHeight">Chiều cao (cm)</label><input id="playerHeight" name="height" type="number" min="145" max="210" value="180" required></div><div class="field"><label for="playerWeight">Cân nặng (kg)</label><input id="playerWeight" name="weight" type="number" min="40" max="115" value="75" required></div></div><div class="row2"><div class="field"><label for="playerFoot">Chân thuận</label><select id="playerFoot" name="foot">'+['Phải','Trái','Hai chân'].map(x=>opt(x,x)).join('')+'</select></div><div class="field"><label for="playerNumber">Số áo</label><input id="playerNumber" name="number" type="number" min="1" max="99" value="10" required></div></div><div class="field"><label for="playerStart">Xuất phát điểm</label><select name="start" id="playerStart"><option value="academy">Tân binh · khoảng 60 OVR</option><option value="talent">Tài năng trẻ · khoảng 68 OVR</option></select></div><div class="row2"><div class="field"><label for="setupLeague">Giải đấu</label><select id="setupLeague">'+Object.values(LEAGUES).map(l=>opt(l.id,l.flag+' '+l.name,l.id===setupLeague)).join('')+'</select></div><div class="field"><label for="setupClub">CLB khởi đầu</label><select id="setupClub" name="club"></select></div></div><div class="card" id="clubPreview" style="margin:10px 0"></div><button class="btn primary btn-block" type="submit">KÝ HỢP ĐỒNG →</button>'+(state?btn('Hủy','close','btn-block ghost'):'')+'<p class="muted" style="font-size:11px;margin-top:10px">Đội hình thật snapshot 2025/26 · <a href="real-player.html">Chơi V2</a> · <a href="classic.html">Chơi V1</a></p></form></section></div>';
 refreshSetup();
}
document.addEventListener('change',e=>{switch(e.target.id){case'setupLeague':refreshSetup();break;case'setupClub':setupClub=e.target.value;setupPreview();break;case'competition':selectedLeague=e.target.value;selectedRoster=null;render();break;case'rosterClub':selectedRoster=e.target.value;render();break}});
document.addEventListener('submit',e=>{if(e.target.id!=='newForm')return;e.preventDefault();let d=Object.fromEntries(new FormData(e.target));if(!d.name.trim()||!d.nation.trim()||!Object.hasOwn(CLUB_MAP,d.club)||!Object.hasOwn(POS,d.position))return;let candidate=makeCareer(d);if(!validCustom(candidate))return;state=candidate;match=null;selectedLeague=null;advanceToFixture();$('modalRoot').innerHTML='';save();showPage('home');toast('Chào mừng '+state.name+' đến '+club(state.club).name+'!')});

Object.assign(ACTIONS,{
 longshot:{name:'Sút xa',desc:'Thử sức từ ngoài vòng cấm',attrs:['longShots','shotPower','composure'],cost:5},
 cannon:{name:'💥 Nã đại bác',desc:'Kỹ năng ẩn · sút xa uy lực',attrs:['longShots','shotPower'],cost:5},
 curl:{name:'Cứa lòng',desc:'Kỹ năng ẩn · sút xoáy về góc xa',attrs:['finishing','curve','control'],cost:4},
 free:{name:'Đá phạt trực tiếp',desc:'Kỹ năng ẩn · sút qua hàng rào',attrs:['freeKick','curve','shotPower'],cost:4},
 header:{name:'Đánh đầu',desc:'Tấn công bóng bổng',attrs:['heading','jumping','attackPosition'],cost:4},
 longpass:{name:'Chuyền dài',desc:'Phát động tấn công nhanh',attrs:['longPass','vision','control'],cost:3},
 cross:{name:'Tạt bóng',desc:'Tạo cơ hội từ hai biên',attrs:['crossing','curve','vision'],cost:3},
 trick:{name:'Ảo thuật gia',desc:'Kỹ năng ẩn · đột phá kỹ thuật',attrs:['dribbling','control','agility'],cost:5},
 slide:{name:'Xoạc bóng chuẩn',desc:'Kỹ năng ẩn · khóa đợt tấn công',attrs:['slidingTackle','interceptions','defPosition'],cost:4}
});
ACTIONS.shoot.attrs=['finishing','composure','attackPosition'];ACTIONS.pass.attrs=['shortPass','vision','control'];ACTIONS.dribble.attrs=['dribbling','control','agility','acceleration'];ACTIONS.defend.attrs=['standingTackle','interceptions','marking'];ACTIONS.safe.attrs=['control','shortPass','balance'];
function options(){let p=state.position,a=p==='GK'?['defend','longpass','safe']:['CB','LB','RB','CDM'].includes(p)?['defend','pass','longpass','safe']:['CM','CAM'].includes(p)?['pass','longshot','shoot','dribble','defend','safe']:['shoot','longshot','dribble','pass','safe'];
 if(p!=='GK'){if(hasTrait('cannon'))a.push('cannon');if(hasTrait('curve'))a.push('curl');if(hasTrait('aerial'))a.push('header');if(hasTrait('freeKick')&&match&&[2,4].includes(match.step))a.push('free');if(hasTrait('cross')||['LW','RW','LB','RB'].includes(p))a.push('cross');if(hasTrait('magician'))a.push('trick');if(hasTrait('clean'))a.push('slide');if(hasTrait('switch')&&!a.includes('longpass'))a.push('longpass')}
 return [...new Set(a)]
}
function actionPower(k){if(state.position==='GK'&&k==='defend')return meanAttrs(['gkDiving','gkReflex','gkHandling','gkPosition']);if(state.position==='GK'&&k==='longpass')return meanAttrs(['gkKicking','longPass','vision']);return meanAttrs(ACTIONS[k].attrs)}
function realXI(id,includePlayer=false){
 let pool=ROSTERS[id].slice().sort((a,b)=>b[6]-a[6]), xi=[],slots=['GK','LB','CB','CB','RB','CDM','CM','CAM','LW','ST','RW'];
 let role=state.position;let replaced=includePlayer?slots.indexOf(role):-1;
 for(let i=0;i<slots.length;i++){let slot=slots[i];if(i===replaced){xi.push({id:'custom',name:state.name,pos:role,ovr:ovr(),team:id,goals:0,assists:0,rating:6});continue}
  let n=pool.findIndex(p=>p[5]===slot);if(n<0)n=pool.findIndex(p=>slot==='GK'?p[5]==='GK':p[5]!=='GK');if(n<0)n=0;let p=pool.splice(n,1)[0];
  if(p)xi.push({id:p[0],name:p[1],pos:p[5],ovr:p[6],team:id,goals:0,assists:0,rating:6});
 }
 return xi
}
const matchMetrics=()=>({minutes:90,shots:0,onTarget:0,pass:0,passOK:0,keyPass:0,dribble:0,dribbleOK:0,tackle:0,tackleOK:0,interceptions:0,saves:0,duels:0,duelsWon:0,fouls:0,yellow:0,distance:0,xg:0});
function createMatch(f,absent=false){
 return {step:0,gf:0,ga:0,goals:0,assists:0,rating:6,energy:state.energy,block:0,log:['Trận đấu bắt đầu.'],own:realXI(state.club,!absent),opp:realXI(f.opp),detail:matchMetrics(),goalLog:[],side:{ownShots:0,ownTarget:0,oppShots:0,oppTarget:0},fixture:{...f,club:state.club,season:state.season,round:state.round},absent}
}
function pickScorer(xi){let a=xi.filter(p=>p.id!=='custom'&&p.pos!=='GK'),atk=a.filter(p=>['ST','LW','RW','CAM','CM'].includes(p.pos));return (atk.length?atk:a)[rng(0,(atk.length?atk:a).length-1)]}
function addGoal(m,side,scorer,minute,assist=false){let p=scorer||(side==='own'?pickScorer(m.own):pickScorer(m.opp));if(!p)return;if(side==='own')m.gf++;else m.ga++;p.goals++;if(p.id==='custom')m.goals++;let assistName='';if(assist){m.assists++;assistName=state.name}else if(Math.random()<.72){let eligible=(side==='own'?m.own:m.opp).filter(q=>q.id!==p.id&&q.id!=='custom'&&q.pos!=='GK');if(eligible.length){let q=eligible[rng(0,eligible.length-1)];q.assists++;assistName=q.name}}m.goalLog.push({minute,name:p.name,team:p.team,assist:assistName});m.log.push(minute+'′ ⚽ '+p.name+' ghi bàn!'+(assist?' Kiến tạo: '+state.name+'.':''))}
function startMatch(sim=false){
 if(match||state.retired||state.round>maxRound)return;if(resumeOverlay())return;
 if(state.injury>0||state.energy<8){if(state.injury>0||sim){finishAbsent();return}toast('Không đủ thể lực. Hãy nghỉ ngơi.',true);return}
 match=createMatch(nextFixture());page='match';
 if(sim){while(match){let opts=options().filter(k=>k!=='safe'),best=opts.slice().sort((a,b)=>actionPower(b)-actionPower(a))[0];let chosen=match.energy<20?'safe':Math.random()<.25?opts[rng(0,opts.length-1)]:best;playAction(chosen,true)}}else render()
}
function playAction(k,sim=false){
 if(!match||!ACTIONS[k]||!options().includes(k))return;
 let m=match,d=m.detail,min=MINS[m.step],o=club(m.fixture.opp),c=club(m.fixture.club),p=m.own.find(p=>p.id==='custom'),skill=actionPower(k),bonus=0,desc='';
 const shooting=['shoot','longshot','cannon','curl','header','free'].includes(k),passing=['pass','longpass','cross'].includes(k),dribbling=['dribble','trick'].includes(k),defending=['defend','slide'].includes(k);
 if(k==='cannon'||k==='curl'||k==='trick'||k==='slide'||k==='free')bonus+=.13;
 if(k==='shoot'&&hasTrait('clinical')||k==='pass'&&hasTrait('architect')||k==='longpass'&&hasTrait('switch')||k==='cross'&&hasTrait('cross')||k==='header'&&hasTrait('aerial'))bonus+=.13;
 if(dribbling&&hasTrait('jet'))bonus+=.07;
 if(defending&&hasTrait('wall'))bonus+=.10;
 if(state.position==='GK'&&defending){if(hasTrait('cat'))bonus+=.13;if(hasTrait('safeHands'))bonus+=.08}
 if(min>=73&&hasTrait('clutch'))bonus+=.12;
 if(k==='header')bonus+=clamp((state.height-180)*.003,-.1,.1);
 let fatigue=Math.max(1,ACTIONS[k].cost-(hasTrait('engine')?1:0)-(dribbling&&hasTrait('jet')?1:0));
 m.energy=clamp(m.energy-fatigue,0,100);
 let quality=clamp(.50+(skill-60)*.009+(m.energy-65)*.002+(state.morale-65)*.002-(o.strength-65)*.004+bonus,.15,.96),ok=Math.random()<quality;
 if(shooting){
  d.shots++;let on=ok||Math.random()<.18;if(on)d.onTarget++;
  let xg=clamp((k==='shoot'?.23:k==='header'?.18:k==='free'?.12:.09)+(skill-60)*.003+bonus*.45,.03,.58);
  d.xg+=xg;let isGoal=on&&Math.random()<clamp(xg/Math.max(.35,quality),.04,.72);
  if(isGoal){addGoal(m,'own',p,min);m.rating+=1.05;desc=k==='cannon'?'NÃ ĐẠI BÁC — SIÊU PHẨM!':'Dứt điểm thành bàn!'}else{m.rating+=on?.12:-.16;desc=on?'Thủ môn đối phương cản phá cú sút.':'Cú sút không trúng đích.'}
 }else if(passing){
  d.pass++;if(ok){d.passOK++;d.keyPass++;m.rating+=.25;let scorer=pickScorer(m.own);if(Math.random()<clamp(.32+bonus+(scorer.ovr-65)*.006,.15,.65)){addGoal(m,'own',scorer,min,true);m.rating+=.8;desc='Đường chuyền dọn cỗ cho '+scorer.name+'.'}else desc='Đường chuyền mở ra cơ hội nguy hiểm.'}else{m.rating-=.21;desc='Đối thủ cắt đường chuyền.'}
 }else if(dribbling){
  d.dribble++;d.duels++;if(ok){d.dribbleOK++;d.duelsWon++;m.rating+=.35;desc='Vượt qua đối thủ thành công.';if(Math.random()<.24){d.shots++;d.onTarget++;d.xg+=.25;if(Math.random()<.33){addGoal(m,'own',p,min);m.rating+=.8;desc='Đột phá rồi ghi bàn!'}}}else{m.rating-=.22;desc='Bị đoạt bóng.'}
 }else if(defending){
  d.duels++;if(state.position==='GK'){m.side.oppShots++;m.side.oppTarget++;if(ok){d.saves++;d.duelsWon++;m.rating+=.58;m.block++;desc='CỨU THUA! Bảo vệ khung thành.'}else{addGoal(m,'opp',null,min);m.rating-=.42;desc='Không thể cản phá cú dứt điểm.'}}else{d.tackle++;if(ok){d.tackleOK++;d.duelsWon++;if(Math.random()<.55)d.interceptions++;m.block++;m.rating+=.35;desc='Đoạt bóng, hóa giải đợt tấn công.'}else{m.rating-=.2;desc='Không tranh chấp thành công.';if(Math.random()<.18){d.fouls++;if(Math.random()<.33)d.yellow++;desc='Phạm lỗi khi tranh bóng.'}}}
 }else{d.pass++;if(ok){d.passOK++;m.rating+=.12;desc='Giữ nhịp và chuyền bóng an toàn.'}else{m.rating-=.05;desc='Mất bóng khi chịu áp lực.'}}
 m.log.push(min+'′ '+desc);
 let ownProb=clamp(.19+(c.strength-o.strength)*.004+(m.fixture.home?.04:0),.08,.40),oppProb=clamp(.22+(o.strength-c.strength)*.004-(m.fixture.home?.03:0),.08,.42);
 if(Math.random()<ownProb){m.side.ownShots++;m.side.ownTarget++;if(Math.random()<.55)addGoal(m,'own',null,min)}
 if(Math.random()<oppProb){m.side.oppShots++;m.side.oppTarget++;if(m.block){m.block--;m.log.push(min+'′ Hàng thủ chặn đợt phản công.')}else if(Math.random()<.65)addGoal(m,'opp',null,min)}
 m.rating=clamp(m.rating,4,10);m.step++;if(m.step>=MINS.length){finishMatch(m);match=null;showResult(m)}else if(!sim)render()
}
function finalizeReport(m,absent=false){
 let d=m.detail,p=m.own.find(p=>p.id==='custom'),pos=state.position;
 if(!absent){
  let base=pos==='GK'?rng(10,26):['CM','CAM','CDM'].includes(pos)?rng(24,54):rng(12,32),ok=Math.round(base*clamp(.67+(state.attributes.shortPass-60)*.004,.5,.95));
  d.pass+=base;d.passOK+=ok;d.distance=+(rng(pos==='GK'?35:84,pos==='GK'?55:120)/10).toFixed(1);
  d.xg=+d.xg.toFixed(2);d.duels+=rng(2,5);d.duelsWon+=Math.min(d.duels-d.duelsWon,rng(1,3));
  if(pos==='GK')d.saves+=Math.min(3,Math.max(0,m.side.oppTarget-m.ga-d.saves));
  p.rating=+clamp(m.rating+(m.gf>m.ga?.2:0)+(m.ga===0&&['GK','CB','LB','RB','CDM'].includes(pos)?.3:0),4,10).toFixed(1);m.rating=p.rating;p.assists=m.assists;
 }else d.minutes=0;
 const assign=(xi,won,gf,ga)=>xi.forEach(q=>{if(q.id==='custom')return;let clean=ga===0&&['GK','CB','LB','RB'].includes(q.pos)?.45:0;q.rating=+clamp(5.8+(q.ovr-60)*.014+(won?.36:gf===ga?.08:-.16)+q.goals*1.05+q.assists*.65+clean+rng(-6,8)/10,4,10).toFixed(1)});
 assign(m.own,m.gf>m.ga,m.gf,m.ga);assign(m.opp,m.ga>m.gf,m.ga,m.gf);
 let winner=[...m.own,...m.opp].sort((a,b)=>b.rating-a.rating||b.goals-a.goals||b.assists-a.assists||b.ovr-a.ovr)[0];
 const strength=club(m.fixture.club).strength-club(m.fixture.opp).strength,poss=clamp(50+Math.round(strength*.40)+rng(-9,9),29,71);
 let ownTarget=Math.max(m.gf,d.onTarget+m.side.ownTarget+rng(0,3)),oppTarget=Math.max(m.ga,m.side.oppTarget,rng(2,6));let ownShots=Math.max(ownTarget,d.shots+m.side.ownShots+rng(4,9)),oppShots=Math.max(oppTarget,m.side.oppShots+rng(5,10));
 return {detail:{...d},mvp:{name:winner.name,id:winner.id,team:winner.team,rating:winner.rating},lineups:[m.own,m.opp],team:{possession:[poss,100-poss],shots:[ownShots,oppShots],onTarget:[ownTarget,oppTarget],passes:[Math.max(d.pass,rng(270,450)+poss*2),rng(270,450)+(100-poss)*2],corners:[rng(1,9),rng(1,9)],fouls:[Math.max(d.fouls,rng(3,12)),rng(3,12)],xg:[+(Math.max(m.gf*.32,d.xg)+ownShots*.075).toFixed(2),+(Math.max(m.ga*.32,oppShots*.13)).toFixed(2)]},goalLog:m.goalLog,log:m.log.slice(),goals:m.goals,assists:m.assists,absent};
}
function finishMatch(m,absent=false){
 let f=m.fixture||nextFixture(),c=club(state.club),o=club(f.opp),round=state.round,wasInjury=state.injury,before=state.trophies.length;
 let report=finalizeReport(m,absent);processEvent(state.world,state.round,m);
 let w=m.gf>m.ga||(m.gf===m.ga&&m.penaltyWinner===state.club),draw=m.gf===m.ga&&!m.penaltyWinner;
 if(!absent){for(let t of [state.stats,state.career,state.byComp[f.comp]??=totals()]){t.apps++;t.goals+=m.goals;t.assists+=m.assists;t.rating+=m.rating;t.wins+=+w}
  if(report.mvp.id==='custom'){state.mvpCount++;state.seasonMvp++;addXP(40);news('★','MVP trận đấu: '+state.name+' ('+m.rating.toFixed(1)+').')}
  if(m.ga===0&&state.position==='GK')state.seasonClean++;
  state.reputation=clamp(state.reputation+Math.max(0,Math.round((m.rating-5)*.6))+m.goals+m.assists,0,100);addXP(Math.round(20+m.rating*4+m.goals*15+m.assists*10+(w?12:0)));
  if(m.energy<25&&Math.random()<.14){state.injury=rng(1,3);news('✚','Chấn thương nhẹ, nghỉ '+state.injury+' trận.')}
  state.energy=clamp(m.energy+12+(hasTrait('engine')?8:0)+Math.round((state.attributes.stamina-60)*.12),0,100)
 }else{if(wasInjury)state.injury--;state.energy=clamp(state.energy+35,0,100)}
 state.money+=salary(c)+(w?300:0)+m.goals*150+m.assists*75;state.morale=clamp(state.morale+(w?5:draw?1:-4),0,100);state.form.push(w?'W':draw?'D':'L');state.form=state.form.slice(-5);
 let result={round,season:state.season,club:c.id,opp:o.id,gf:m.gf,ga:m.ga,rating:absent?0:m.rating,comp:f.comp,stage:f.stage,penaltyWinner:m.penaltyWinner||null,report};
 state.results.push(result);if(state.results.length>150)delete state.results[state.results.length-151].report;
 news('⚽',c.name+' '+m.gf+'–'+m.ga+' '+o.name+(absent?' · Không ra sân.':' · Điểm '+m.rating.toFixed(1)+'.'));
 state.round++;state.trained=false;state.rested=false;advanceToFixture();
 for(let t of state.trophies.slice(before))state.celebrations.push({name:t.name,club:c.id,season:t.season,individual:!t.name.startsWith('Vô địch ')});
 if(!state.seasonDone&&!state.retired)maybeEvent();
 save();m.resultIndex=state.results.length-1;
}
function finishAbsent(){let f=nextFixture(),m=createMatch(f,true),[a,b]=aiScore(state.club,f.opp);for(let i=0;i<a;i++)addGoal(m,'own',null,rng(2,89));for(let i=0;i<b;i++)addGoal(m,'opp',null,rng(2,89));m.rating=0;finishMatch(m,true);showResult(m,true)}
function personalAwards(){
 let awards=[];
 if(state.stats.goals>=25)awards.push('Tay săn bàn · 25 bàn/mùa');
 if(state.stats.assists>=18)awards.push('Vua kiến tạo · 18 kiến tạo/mùa');
 if(state.stats.apps>=20&&state.seasonMvp>=8&&+avg(state.stats)>=7.4)awards.push('Cầu thủ xuất sắc của mùa (mô phỏng)');
 if(state.position==='GK'&&state.seasonClean>=15)awards.push('Găng tay vàng (mô phỏng)');
 for(let name of awards){state.trophies.push({name,season:state.season});state.money+=4000;news('🏅','Danh hiệu cá nhân: '+name)}
}
function reportStat(name,values,suffix=''){let [a,b]=values,w=a+b?a/(a+b)*100:50;return '<div class="report-stat"><b>'+a+suffix+'</b><div><span>'+name+'</span><div class="bar"><div style="width:'+w+'%"></div></div></div><b>'+b+suffix+'</b></div>'}
function showStoredReport(i){
 let r=state.results[i];if(!r)return;let v=r.report,c=club(r.club),o=club(r.opp),win=r.gf>r.ga||r.penaltyWinner===r.club,draw=r.gf===r.ga&&!r.penaltyWinner;
 let body='<div class="caps lime">'+compLogo(r.comp)+escapeHTML(leagueNames(r.comp))+' · '+escapeHTML(r.stage||'')+'</div><h2>'+ (win?'CHIẾN THẮNG':draw?'HÒA':'THẤT BẠI')+'</h2><div class="report-teams"><div>'+badge(c)+'<b>'+escapeHTML(c.name)+'</b></div><div class="report-score">'+r.gf+' : '+r.ga+'</div><div>'+badge(o)+'<b>'+escapeHTML(o.name)+'</b></div></div>'+(r.penaltyWinner?'<p class="gold">Luân lưu: '+escapeHTML(club(r.penaltyWinner).name)+' chiến thắng</p>':'');
 if(v){let d=v.detail;let metrics=[['Điểm trận',r.rating?r.rating.toFixed(1):'—'],['Bàn thắng',v.goals],['Kiến tạo',v.assists],['Phút thi đấu',d.minutes],['Sút / trúng đích',d.shots+' / '+d.onTarget],['Chuyền chính xác',d.pass?Math.round(d.passOK/d.pass*100)+'%':'—'],['Chuyền thành công',d.passOK+' / '+d.pass],['Chuyền tạo cơ hội',d.keyPass],['Qua người',d.dribbleOK+' / '+d.dribble],['Tắc bóng',d.tackleOK+' / '+d.tackle],['Cắt bóng',d.interceptions],['Tranh chấp',d.duelsWon+' / '+d.duels],['Cứu thua',d.saves],['xG cá nhân',d.xg],['Quãng đường (km)',d.distance],['Phạm lỗi / thẻ',d.fouls+' / '+d.yellow]];
 body+='<div class="report-player">'+badge(club(v.mvp.team),true)+'<div style="flex:1"><div class="caps gold">CẦU THỦ XUẤT SẮC NHẤT TRẬN</div><h3>'+escapeHTML(v.mvp.name)+(v.mvp.id==='custom'?' · BẠN':'')+'</h3><small>'+escapeHTML(club(v.mvp.team).name)+'</small></div><strong>'+v.mvp.rating.toFixed(1)+'</strong></div><h3>Thông số cá nhân</h3><div class="report-grid">'+metrics.map(([k,val])=>'<div><b>'+escapeHTML(val)+'</b><small>'+k+'</small></div>').join('')+'</div><h3>Thống kê hai đội</h3>'+[['Kiểm soát bóng','possession','%'],['Sút','shots',''],['Trúng đích','onTarget',''],['Chuyền bóng','passes',''],['Phạt góc','corners',''],['Phạm lỗi','fouls',''],['xG (mô phỏng)','xg','']].map(([n,k,s])=>reportStat(n,v.team[k],s)).join('')+'<h3 style="margin-top:15px">Bàn thắng</h3>'+(v.goalLog.length?v.goalLog.slice().sort((a,b)=>a.minute-b.minute).map(g=>'<p class="muted">'+g.minute+'′ '+escapeHTML(g.name)+' · '+escapeHTML(club(g.team).short)+(g.assist?' · KT '+escapeHTML(g.assist):'')+'</p>').join(''):'<p class="muted">Không có bàn thắng.</p>')+'<h3 style="margin-top:15px">Chấm điểm 22 cầu thủ</h3><div class="table-wrap"><table><thead><tr><th>VT</th><th>Cầu thủ</th><th>CLB</th><th>B</th><th>KT</th><th>Điểm</th></tr></thead><tbody>'+v.lineups.flat().slice().sort((a,b)=>b.rating-a.rating).map(p=>'<tr class="'+(p.id==='custom'?'mine':'')+'"><td>'+escapeHTML(p.pos)+'</td><td>'+escapeHTML(p.name)+'</td><td>'+escapeHTML(club(p.team).short)+'</td><td>'+p.goals+'</td><td>'+p.assists+'</td><td><strong>'+p.rating.toFixed(1)+'</strong></td></tr>').join('')+'</tbody></table></div><details><summary>Diễn biến trận</summary><div class="report-log">'+v.log.map(x=>'<p class="muted">'+escapeHTML(x)+'</p>').join('')+'</div></details>';
 }else body+='<p>Điểm trận: '+r.rating.toFixed(1)+' · Báo cáo chi tiết của trận cũ đã được lưu gọn để giảm dung lượng.</p>';
 $('modalRoot').innerHTML='<div class="overlay"><section class="modal wide match-report" role="dialog" aria-modal="true">'+body+'<br>'+btn('Tiếp tục','close','primary btn-block')+'</section></div>';
}
function showResult(m){render();showStoredReport(m.resultIndex)}

const EVENTS={
 mentor:{title:'Đàn anh hướng dẫn',icon:'🤝',story:'Một đồng đội giàu kinh nghiệm mời bạn ở lại sân tập sau giờ để học cách đọc trận đấu.',choices:[['Ở lại học hỏi','Tầm nhìn +2 · XP +30 · Thể lực −10',{attr:{vision:2},xp:30,energy:-10}],['Về nghỉ ngơi','Thể lực +12 · Tinh thần +3',{energy:12,morale:3}]]},
 interview:{title:'Báo chí chú ý',icon:'🎙',story:'Sau trận gần đây, phóng viên muốn phỏng vấn bạn về mục tiêu trong mùa này.',choices:[['Trả lời tự tin','Danh tiếng +5 · Tinh thần +4',{reputation:5,morale:4}],['Nói về tập thể','Tinh thần +8 · XP +15',{morale:8,xp:15}]]},
 rehab:{title:'Cơ thể lên tiếng',icon:'🩺',story:'Bác sĩ đội bóng nhận thấy bạn đang tích lũy mệt mỏi sau lịch đấu dày đặc.',choices:[['Phục hồi chuyên sâu','Thể lực +25 · Chi phí €500',{energy:25,money:-500,injury:-1}],['Nghỉ tại nhà','Thể lực +12 · Tinh thần +2',{energy:12,morale:2}]]},
 charity:{title:'Gặp gỡ người hâm mộ',icon:'♥',story:'Hội cổ động viên tổ chức sự kiện bóng đá cộng đồng và mời bạn tham dự.',choices:[['Tham gia giao lưu','Danh tiếng +5 · Tinh thần +8 · Thể lực −5',{reputation:5,morale:8,energy:-5}],['Gửi lời động viên','Danh tiếng +2 · Tinh thần +2',{reputation:2,morale:2}]]},
 sponsor:{title:'Lời mời tài trợ',icon:'€',story:'Một nhãn hàng thể thao mời bạn tham gia chiến dịch quảng bá trong ngày nghỉ.',choices:[['Nhận lời','Tiền +€3.500 · Danh tiếng +3 · Thể lực −8',{money:3500,reputation:3,energy:-8}],['Tập trung thi đấu','Tinh thần +6 · XP +20',{morale:6,xp:20}]]},
 pressure:{title:'Áp lực từ khán đài',icon:'⚡',story:'Một số cổ động viên kỳ vọng bạn sẽ tạo ra khác biệt trong trận đấu sắp tới.',choices:[['Biến áp lực thành động lực','Bình tĩnh +2 · XP +25',{attr:{composure:2},xp:25}],['Tâm sự với ban huấn luyện','Tinh thần +10 · Thể lực +5',{morale:10,energy:5}]]},
 gym:{title:'Buổi tập thể lực bổ sung',icon:'🏋',story:'HLV thể lực có một giáo án cá nhân để cải thiện sức bền và tốc độ.',choices:[['Thử giáo án','Sức bền +2 · Tăng tốc +1 · Thể lực −12',{attr:{stamina:2,acceleration:1},energy:-12,xp:20}],['Giữ thể trạng cho trận tới','Thể lực +10',{energy:10}]]},
 technical:{title:'Video phân tích kỹ thuật',icon:'📽',story:'Ban phân tích gửi video những tình huống bạn có thể xử lý tốt hơn.',choices:[['Phân tích cùng HLV','Khống chế +2 · Phản ứng +1 · XP +20',{attr:{control:2,reactions:1},xp:20}],['Xem chiến thuật của đội','Chuyền ngắn +1 · Chọn vị trí tấn công +2',{attr:{shortPass:1,attackPosition:2}}]]},
 freekick:{title:'Giáo án bóng chết',icon:'🎯',story:'Trợ lý HLV muốn thử bạn trong buổi tập đá phạt trực tiếp.',choices:[['Rèn đá phạt','Đá phạt +2 · Độ xoáy +1 · Thể lực −8',{attr:{freeKick:2,curve:1},energy:-8}],['Tập sút xa','Sút xa +2 · Lực sút +1 · Thể lực −8',{attr:{longShots:2,shotPower:1},energy:-8}]]},
 rivals:{title:'Trận đấu tâm điểm',icon:'🔥',story:'Cả đội đang chuẩn bị cho giai đoạn quan trọng. HLV đề nghị bạn dành thời gian củng cố tinh thần.',choices:[['Tổ chức họp đội','Tinh thần +12 · Danh tiếng +2',{morale:12,reputation:2}],['Tập riêng kỹ thuật','Rê bóng +2 · XP +20 · Thể lực −8',{attr:{dribbling:2},xp:20,energy:-8}]]},
 defense:{title:'Tư duy phòng ngự',icon:'🛡',story:'HLV chỉ ra các khoảng trống mà bạn có thể khai thác hoặc bảo vệ khi đối thủ lên bóng.',choices:[['Nghiên cứu tranh chấp','Cắt bóng +2 · Kèm người +1',{attr:{interceptions:2,marking:1}}],['Nghiên cứu khoảng trống','Tầm nhìn +2 · Chọn vị trí phòng ngự +1',{attr:{vision:2,defPosition:1}}]]},
 recovery:{title:'Một ngày tự do',icon:'☀',story:'Đội bóng được nghỉ một ngày sau chuỗi trận căng thẳng.',choices:[['Dành thời gian cho gia đình','Tinh thần +12 · Thể lực +10',{morale:12,energy:10}],['Tập thêm cá nhân','XP +45 · Sức bền +1 · Thể lực −7',{xp:45,attr:{stamina:1},energy:-7}]]},
 contract:{title:'Cuộc gặp người đại diện',icon:'📋',story:'Người đại diện muốn nghe định hướng sự nghiệp của bạn trước giai đoạn chuyển nhượng.',choices:[['Xây dựng thương hiệu','Danh tiếng +4 · XP +15',{reputation:4,xp:15}],['Ưu tiên phát triển kỹ năng','Bình tĩnh +1 · Năng suất +2',{attr:{composure:1,workRate:2}}]]},
 keeper:{title:'Buổi luyện phản xạ',icon:'🧤',story:'HLV thủ môn chuẩn bị bài tập phản xạ cự ly gần và xử lý bóng bổng.',choices:[['Luyện phản xạ','Phản xạ GK +2 · Bay người +1',{attr:{gkReflex:2,gkDiving:1},energy:-8}],['Luyện bắt bóng','Bắt bóng +2 · Chọn vị trí GK +1',{attr:{gkHandling:2,gkPosition:1},energy:-8}]]}
};
function maybeEvent(force=false){
 let played=state.results.length,gap=played-state.lastEventAt;if(state.pendingEvent||(!force&&(gap<2||gap<5&&Math.random()>.26)))return false;
 let keys=Object.keys(EVENTS).filter(k=>state.position==='GK'?k!=='freekick':k!=='keeper'),recent=new Set(state.eventHistory.slice(-3).map(e=>e.id)),available=keys.filter(k=>!recent.has(k));if(!available.length)available=keys;
 let id=available[rng(0,available.length-1)];state.pendingEvent={id,season:state.season,round:state.round};state.lastEventAt=played;return true
}
function showEvent(){
 let ev=EVENTS[state.pendingEvent.id];$('modalRoot').innerHTML='<div class="overlay"><section class="modal event-modal" role="dialog" aria-modal="true"><div class="caps lime">SỰ KIỆN SỰ NGHIỆP</div><div style="font-size:48px">'+ev.icon+'</div><h2>'+ev.title+'</h2><p>'+ev.story+'</p><div class="event-options">'+ev.choices.map(([n,desc,e],i)=>'<button class="btn '+(i===0?'primary':'ghost')+'" data-action="event:'+i+'" '+(e.money<0&&state.money<-e.money?'disabled':'')+'><b>'+n+'</b><small>'+desc+'</small></button>').join('')+'</div></section></div>'
}
function resolveEvent(i){
 if(!state.pendingEvent||!Number.isInteger(i))return;let id=state.pendingEvent.id,ev=EVENTS[id],choice=ev.choices[i];if(!choice)return;let [n,desc,e]=choice;if(e.money<0&&state.money<-e.money)return;
 for(let k of ['energy','morale','reputation'])if(e[k])state[k]=clamp(state[k]+e[k],0,100);
 if(e.money)state.money+=e.money;if(e.injury)state.injury=Math.max(0,state.injury+e.injury);if(e.xp)addXP(e.xp);
 for(let [a,val] of Object.entries(e.attr||{}))state.attributes[a]=clamp(state.attributes[a]+val,1,99);
 syncSkills(state);unlockTraits();state.eventHistory.push({id,choice:i,season:state.season,round:state.round});state.pendingEvent=null;news(ev.icon,ev.title+' · '+n+' ('+desc+')');$('modalRoot').innerHTML='';save();render();resumeOverlay();
}
function showCelebration(){
 let t=state.celebrations[0],c=club(t.club);let conf=Array.from({length:24},(_,i)=>'<i style="left:'+((i*47)%100)+'%;animation-delay:'+(-i*.13)+'s;animation-duration:'+(2.1+(i%6)*.23)+'s"></i>').join('');
 $('modalRoot').innerHTML='<div class="overlay"><section class="modal cutscene" role="dialog" aria-modal="true"><div class="confetti">'+conf+'</div><div class="caps gold">'+(t.individual?'LỄ TRAO GIẢI CÁ NHÂN':'KHOẢNH KHẮC ĐĂNG QUANG')+'</div><div class="trophy-stage">'+badge(c)+'<div class="big-trophy">'+(t.individual?'🏅':'🏆')+'</div></div><h2 style="font-size:36px;color:var(--gold)">'+escapeHTML(t.name)+'</h2><h3 style="margin:12px 0">'+escapeHTML(state.name)+' · '+escapeHTML(c.name)+'</h3><p>Mùa '+(2024+t.season)+'/'+(2025+t.season)+' · Danh hiệu đã được lưu vào phòng trưng bày.</p><br>'+btn('Nâng cao danh hiệu →','celebrate','primary btn-block')+'</section></div>'
}
function finishCelebration(){if(!state.celebrations.length)return;state.celebrations.shift();save();$('modalRoot').innerHTML='';resumeOverlay()}
function resumeOverlay(){if(!state)return false;if(state.celebrations.length){showCelebration();return true}if(state.pendingEvent){showEvent();return true}return false}
function settingsView(){return header('Cài đặt','Quản lý tiến trình và dữ liệu trò chơi.')+'<section class="card">'+cardHead('Dữ liệu sự nghiệp')+'<div class="settings-row"><div><h3>Xuất file lưu V3</h3><p>Sao lưu hoặc đổi thiết bị.</p></div>'+btn('Xuất JSON','export')+'</div><div class="settings-row"><div><h3>Nhập file lưu V3</h3><p>Thay thế tiến trình hiện tại.</p></div>'+btn('Nhập JSON','import')+'</div><div class="settings-row"><div><h3>Sự nghiệp mới</h3><p>Xuất bản sao trước khi bắt đầu.</p></div>'+btn('Bắt đầu mới','reset','danger')+'</div></section><br><section class="card">'+cardHead('Become a Legend V3 · LM')+'<p>Tạo cầu thủ riêng · Đồng đội và đối thủ thật · 36 thuộc tính · 16 kỹ năng ẩn · 14 sự kiện · MVP và cutscene danh hiệu.</p><p class="muted">Đội hình snapshot 2025/26. Các chỉ số, lịch thi đấu, kết quả, giải thưởng cá nhân, sự kiện và tình huống đều là mô phỏng. Logo hiển thị từ CDN Transfermarkt; nếu nguồn không tải được, game dùng ký hiệu CLB.</p><p><a href="https://github.com/AmaanJilani1/Statlyx">Nguồn dữ liệu</a> · <a href="real-player.html">Bản V2</a> · <a href="classic.html">Bản V1</a></p></section>'}
load();render();if(!state)openNew();else resumeOverlay();
