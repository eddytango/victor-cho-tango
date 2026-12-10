{
/* ---------- 콘텐츠 데이터: 2026년 12월 포스터 기준 (현재 사이트와 동일) ---------- */
const VENUES={
  ocho:{name:'스튜디오 A',addr:'서울 OO구 OO로 12 지하 1층'},
  pista:{name:'스튜디오 B',addr:'서울 OO구 OO로 34 2층'}
};
const CLASSES=[
  {id:'figura',day:2,dayName:'화요일',time:'19:30–21:00',venue:'ocho',c:'#F4941E',on:'#222021',
   name:'피구라 트레이닝 클래스',short:'피구라',sub:'라인, 회전, 다이내믹의 완성',
   desc:'다이내믹한 회전과 다양한 피구라를 통해 탱고의 구조와 흐름을 익히는 테크닉 중심 클래스입니다.',
   pts:['기본 자세와 체중 이동','다이내믹한 회전 연습','시퀀스와 공간 활용','음악에 맞춘 실전 트레이닝'],
   dates:[1,8,15,22],p4:'12만 원',p1:'3만5천 원'},
  {id:'walk',day:6,dayName:'토요일',time:'15:00–16:30',venue:'pista',c:'#46B5CC',on:'#16323a',
   name:'걷기 · 안기 무브먼트',short:'걷기·안기',sub:'탱고의 기본, 몸을 깨우는 훈련',
   desc:'올바른 걷기와 축, 안기의 질, 몸의 사용과 균형을 통해 자연스러운 무브먼트를 연결합니다.',
   pts:['올바른 걷기와 축','안기의 질과 방향','몸의 사용과 균형','자연스러운 무브먼트 연결'],
   dates:[5,12,19,26],p4:'12만 원',p1:'3만5천 원'},
  {id:'comp',day:0,dayName:'일요일',time:'15:00–18:00',venue:'ocho',c:'#D33924',on:'#ffffff',
   name:'대회 실전 트레이닝',short:'대회',sub:'대회에서 통하는 기술과 표현',
   desc:'대회를 위한 기술, 음악, 표현을 체계적으로 훈련하는 실전 중심 클래스입니다.',
   pts:['대회를 바라보는 시선 & 구성','음악 해석과 표현력 훈련','파트너와의 호흡 및 에너지','실전 시뮬레이션 & 피드백'],
   dates:[6,13,20,27],p4:'15만 원',p1:'4만 원'}
];
const ICONS={
  figura:'<path d="M70 70 C 40 40, 40 24, 70 28 C 100 24, 100 40, 70 70 C 40 100, 40 116, 70 112 C 100 116, 100 100, 70 70Z" fill="none" stroke="#16586A" stroke-width="6" stroke-linejoin="round" transform="rotate(90 70 70)"/><circle cx="28" cy="70" r="7" fill="#D33924"/><circle cx="112" cy="70" r="7" fill="#FCF1D2"/>',
  walk:'<circle cx="56" cy="42" r="12" fill="#16586A"/><circle cx="84" cy="42" r="12" fill="#FFFFFF"/><path d="M40 112 C40 80 50 62 66 62" fill="none" stroke="#16586A" stroke-width="10" stroke-linecap="round"/><path d="M100 112 C100 80 90 62 74 62" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/><path d="M44 80 C60 70 80 70 96 80" fill="none" stroke="#16586A" stroke-width="6" stroke-linecap="round"/>',
  comp:'<path d="M46 34 H94 V54 a24 24 0 0 1 -48 0Z" fill="#FCF1D2"/><path d="M46 40 H34 a12 14 0 0 0 14 22 M94 40 H106 a12 14 0 0 1 -14 22" fill="none" stroke="#FCF1D2" stroke-width="5"/><rect x="64" y="76" width="12" height="16" fill="#FCF1D2"/><rect x="50" y="92" width="40" height="12" rx="3" fill="#16586A"/><path d="M70 42 l3.5 7 l7.5 1 l-5.5 5 l1.5 7.5 l-7 -4 l-7 4 l1.5 -7.5 l-5.5 -5 l7.5 -1Z" fill="#F4941E"/>'
};
const PHONE='010-0000-0000',PHONE_RAW='01000000000',INSTA='#trial';
const DAYS=[{d:1,s:'월'},{d:2,s:'화'},{d:3,s:'수'},{d:4,s:'목'},{d:5,s:'금'},{d:6,s:'토'},{d:0,s:'일'}];
const $=s=>document.querySelector(s);
const byDay=d=>CLASSES.filter(c=>c.day===d);
const icon=c=>`<svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="70" fill="rgba(255,255,255,.22)"/>${ICONS[c.id]}</svg>`;

/* 수업 카드 */
const grid=$('#classGrid');
if(grid)grid.innerHTML=CLASSES.map(c=>`
  <div class="col-md-6 col-lg-4 reveal"><article class="cls" style="--c:${c.c};--on:${c.on}">
    <div class="cls-top">${icon(c)}<div><div class="day">${c.dayName} · <span class="nowrap">${c.time}</span></div><h3>${c.name}</h3></div></div>
    <div class="cls-body">
      <div class="sub">${c.sub}</div><p class="mb-0">${c.desc}</p>
      <ul>${c.pts.map(p=>`<li>${p}</li>`).join('')}</ul>
      <div class="meta"><span><b>장소</b>${VENUES[c.venue].name} · ${VENUES[c.venue].addr}</span><span><b>일정</b>12월 ${c.dates.join(' / ')}</span><span><b>수강료</b><span class="nowrap">4회 ${c.p4}</span> / <span class="nowrap">1회 ${c.p1}</span></span></div>
    </div></article></div>`).join('');

/* 요일 탭 시간표 */
const tabs=$('#dayTabs'),panel=$('#dayPanel');
const showDay=d=>{
  tabs.querySelectorAll('.nav-link').forEach(b=>{const on=+b.dataset.day===d;b.classList.toggle('active',on);b.setAttribute('aria-selected',on)});
  const list=byDay(d);
  panel.innerHTML=list.length?list.map(c=>`
    <div class="slot" style="--c:${c.c}">
      <div class="time">${c.time}</div>
      <div><h3>${c.name}</h3><div class="where">${VENUES[c.venue].name} · ${VENUES[c.venue].addr}<br>12월 ${c.dates.join(' / ')}일</div></div>
      <a class="btn btn-enc" href="${document.getElementById('trialForm')?'#trial':'index.html#trial-'+c.id}" data-pick="${c.id}">신청하기</a>
    </div>`).join(''):`<div class="empty">이 요일에는 정규 수업이 없어요. 화 · 토 · 일 탭을 눌러 보세요.</div>`;
};
if(tabs&&panel){
  tabs.innerHTML=DAYS.map(x=>`<li class="nav-item" role="presentation"><button class="nav-link${byDay(x.d).length?' has':''}" type="button" role="tab" data-day="${x.d}" aria-label="${x.s}요일${byDay(x.d).length?', 수업 있음':''}">${x.s}</button></li>`).join('');
  tabs.addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b)showDay(+b.dataset.day)});
  tabs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const bs=[...tabs.querySelectorAll('.nav-link')],i=bs.indexOf(document.activeElement);if(i<0)return;const n=bs[(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length];n.focus();showDay(+n.dataset.day)});
  const today=new Date().getDay();showDay(byDay(today).length?today:2);
}

/* 수강료 */
const pg=$('#priceGrid');
if(pg)pg.innerHTML=CLASSES.map((c,i)=>`
  <div class="col-md-4 reveal"><div class="price${i===2?' feat':''}" style="--c:${c.c}">
    <h3 class="h5 mb-0">${c.name}</h3><div class="small">${c.dayName} ${c.time}</div>
    <div class="p4">${c.p4}<small> / 4회</small></div><div class="p1">1회 ${c.p1}</div>
    <div class="dates">12월 ${c.dates.join(' · ')}일</div>
    <a class="btn ${i===2?'btn-enc':'btn-line'}" href="#trial" data-pick="${c.id}">이 수업 신청</a>
  </div></div>`).join('');

/* 12월 달력 (시간표 페이지) */
const month=$('#month');
if(month){
  const first=new Date(2026,11,1).getDay(),lead=(first+6)%7;
  let h=DAYS.map(x=>`<div class="dh">${x.s}</div>`).join('')+'<div class="d off"></div>'.repeat(lead);
  for(let d=1;d<=31;d++){const ev=CLASSES.filter(c=>c.dates.includes(d));
    h+=`<div class="d"><span class="num">${d}</span>${ev.map(c=>`<span class="ev" style="--c:${c.c};--on:${c.on}" title="${c.name} ${c.time}">${c.short} ${c.time.split('–')[0]}</span>`).join('')}</div>`}
  month.innerHTML=h;
  $('#legend').innerHTML=CLASSES.map(c=>`<span style="--c:${c.c}">${c.name} (${c.dayName} ${c.time})</span>`).join('');
}

/* 체험 신청: 서버가 없어서 문자·인스타 DM으로 보냄 */
const form=$('#trialForm');
if(form){
  const sel=$('#fClass'),dateSel=$('#fDate'),msg=$('#formMsg'),box=$('#copyBox');
  sel.innerHTML=CLASSES.map(c=>`<option value="${c.id}">${c.name} (${c.dayName} ${c.time})</option>`).join('');
  const fillDates=()=>{const c=CLASSES.find(x=>x.id===sel.value);dateSel.innerHTML='<option value="">아무 날이나 좋아요</option>'+c.dates.map(d=>`<option>12월 ${d}일</option>`).join('')};
  sel.addEventListener('change',fillDates);fillDates();
  document.addEventListener('click',e=>{const a=e.target.closest('[data-pick]');if(!a||!a.getAttribute('href').startsWith('#'))return;sel.value=a.dataset.pick;fillDates()});
  const pick=location.hash.match(/^#trial-(\w+)/);
  if(pick&&CLASSES.some(c=>c.id===pick[1])){sel.value=pick[1];fillDates();$('#trial').scrollIntoView()}
  const text=()=>{const c=CLASSES.find(x=>x.id===sel.value),v=id=>$(id).value.trim();
    return `[체험 수업 신청]\n이름: ${v('#fName')||'-'}\n수업: ${c.name} (${c.dayName} ${c.time})\n희망 날짜: ${dateSel.value||'아무 날이나'}\n참여: ${$('input[name=fWith]:checked').value}\n${v('#fMemo')?'메모: '+v('#fMemo'):''}`.trim()};
  form.addEventListener('submit',e=>{e.preventDefault();
    if(!$('#fName').value.trim()){msg.textContent='이름을 적어 주세요.';$('#fName').focus();return}
    const t=text();box.textContent=t;box.hidden=false;
    /* 샘플: 실제 사이트에서는 여기서 강사 번호로 문자 앱이 열림 */
    msg.innerHTML=`샘플 페이지라 실제로 보내지 않아요. 실제 사이트에서는 이 내용으로 강사에게 문자 앱이 바로 열립니다.`});
  $('#copyBtn').addEventListener('click',async()=>{const t=text();box.textContent=t;box.hidden=false;
    try{await navigator.clipboard.writeText(t);msg.textContent='복사했어요. 인스타그램 DM이나 문자에 붙여 넣어 보내 주세요.'}catch{msg.textContent='복사가 막혀 있어요. 아래 글을 길게 눌러 복사해 주세요.'}});
}

/* 수상 숫자 카운트업 + 등장 효과 */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.reveal');
if(calm||!('IntersectionObserver' in window))els.forEach(x=>x.classList.add('in'));
else{const revealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}}),{threshold:.12});els.forEach(x=>revealIO.observe(x))}
const nums=document.querySelectorAll('.stat .n[data-count]');
if(!calm&&'IntersectionObserver' in window){
  const countIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;countIO.unobserve(e.target);
    const el=e.target,end=+el.dataset.count,t0=performance.now();
    const step=now=>{const k=Math.min(1,(now-t0)/900);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.5});
  nums.forEach(n=>{n.textContent='0';countIO.observe(n)})}

/* 모바일 메뉴: 링크 누르면 닫기 */
const nav=$('#navMain');
if(nav)nav.addEventListener('click',e=>{if(e.target.closest('.nav-link')&&nav.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(nav).hide()});
}
