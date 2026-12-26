/* 화면: 사람 목록, 입력, 풀이 탭, 저장 */
{
  const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), rich = s => esc(s).split('**').map((x, i) => i % 2 ? `<b>${x}</b>` : x).join('');
  const E = Engine, KEY = 'jipijigi-v1';
  const PLACES = [['서울', 126.98], ['인천', 126.7], ['수원·경기 남부', 127.03], ['의정부·경기 북부', 127.05], ['춘천', 127.73], ['강릉', 128.88], ['원주', 127.92], ['청주', 127.49], ['충주', 127.93], ['대전', 127.38], ['세종', 127.29], ['천안', 127.15], ['전주', 127.15], ['군산', 126.74], ['광주', 126.85], ['목포', 126.39], ['여수·순천', 127.66], ['대구', 128.6], ['영천', 128.94], ['경주', 129.22], ['포항', 129.34], ['안동', 128.73], ['구미', 128.34], ['부산', 129.08], ['울산', 129.31], ['창원·마산', 128.68], ['진주', 128.11], ['제주', 126.53], ['평양', 125.75], ['직접 입력', 0]];
  // 큰 메뉴와 그 안의 화면. 주소(#이름)는 안쪽 화면의 이름이다.
  const NAV = [['home', '만화', [['home', '만화'], ...Toon.ID.map(i => ['ep-' + i, i])]], ['ask', '질문', [['ask', '질문']]], ['us', '우리', [['match', '둘이서'], ['crew', '다 같이']]], ['more', '자세히', [['nature', '성향'], ['career', '일과 직업'], ['chart', '사주'], ['luck', '10년 흐름'], ['year', '올해'], ['life', '평생'], ['topics', '분야별'], ['days', '좋은 날']]]];
  const ICON = { home: '<path d="M3 4h18v12h-9l-5 4.5V16H3z"/><path d="M8 9.5v.5M16 9.5v.5"/>', ask: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.4q.3-2.6 2.8-2.6t2.7 2.3q0 1.6-1.7 2.4-1.1.6-1.1 1.9M12 17v.3"/>', us: '<circle cx="7.5" cy="8" r="3.5"/><circle cx="16.5" cy="8" r="3.5"/><path d="M2 19q5.5-7 11 0M11 19q5.5-7 11 0"/>', more: '<path d="M5 3.5h14v17H5zM8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>' };
  // 직접 입력한 지역 이름에서 경도를 찾는다(시·군 중심의 대략값, 0.1°는 24초 차이).
  const TOWN = '성남127.14 용인127.18 고양126.83 파주126.78 김포126.72 부천126.77 안산126.83 안양126.95 시흥126.8 광명126.86 화성126.83 평택127.11 오산127.08 이천127.44 여주127.64 안성127.28 하남127.21 구리127.13 남양주127.22 양평127.49 가평127.51 포천127.2 동두천127.06 양주127.05 연천127.07 과천126.99 군포126.94 의왕126.97 수원127.03 의정부127.03 강화126.49 속초128.59 동해129.11 삼척129.17 태백128.99 홍천127.89 횡성127.98 영월128.46 평창128.39 정선128.66 철원127.31 화천127.71 양구127.99 인제128.17 양양128.62 제천128.19 보은127.73 옥천127.57 영동127.78 증평127.58 진천127.44 괴산127.79 음성127.69 단양128.37 공주127.12 보령126.61 아산127 서산126.45 논산127.1 계룡127.25 당진126.65 금산127.49 부여126.91 서천126.69 청양126.8 홍성126.66 예산126.85 태안126.3 익산126.96 정읍126.86 남원127.39 김제126.88 완주127.16 진안127.42 무주127.66 장수127.52 임실127.29 순창127.14 고창126.7 부안126.73 나주126.71 광양127.7 여수127.66 순천127.49 담양126.99 곡성127.29 구례127.46 고흥127.28 보성127.08 화순126.99 장흥126.91 강진126.77 해남126.6 영암126.7 무안126.48 함평126.52 영광126.51 장성126.78 완도126.76 진도126.26 신안126.38 김천128.11 영주128.62 상주128.16 문경128.19 경산128.74 의성128.7 청송129.06 영양129.11 영덕129.37 청도128.73 고령128.26 성주128.28 칠곡128.4 예천128.45 봉화128.73 울진129.4 울릉130.91 군위128.57 통영128.43 사천128.06 김해128.89 밀양128.75 거제128.62 양산129.04 의령128.26 함안128.41 창녕128.49 남해127.89 하동127.75 산청127.87 함양127.73 거창127.91 합천128.17 창원128.68 마산128.57 진해128.71 서귀포126.56 개성126.55 함흥127.54 원산127.44 신의주124.4 청진129.78 해주125.71'.split(' ').map(x => [x.replace(/[\d.]+$/, ''), +x.match(/[\d.]+$/)[0]]);
  const ALL = [...PLACES.filter(x => x[1] && !/·/.test(x[0])), ...TOWN];
  function lonOf(t) {
    t = t.trim(); if (/고성/.test(t)) return /강원/.test(t) ? 128.47 : /경남|경상남/.test(t) ? 128.32 : 0;
    if (/경기/.test(t) && /광주/.test(t)) return 127.26;
    for (const w of t.split(/[\s,]+/)) { const x = ALL.find(([n]) => w.startsWith(n) && /^(시|군|읍|도|특별시|광역시|특별자치시|특별자치도)?$/.test(w.slice(n.length))); if (x) return x[1]; }
    return 0;
  }
  const SAMPLES = [{ id: 'sample', name: '김하늘', sample: true, sex: 'female', cal: 'solar', y: 1998, m: 4, d: 12, h: 10, mi: 20, place: '서울', lon: 126.98, marital: 'single' }, { id: 'sample2', name: '이도윤', sample: true, sex: 'male', cal: 'solar', y: 1996, m: 11, d: 3, h: 19, mi: 40, place: '부산', lon: 129.08, marital: 'single' }];
  const d0 = new Date(); const Y0 = d0.getFullYear() + (d0.getMonth() >= 9 ? 1 : 0); let S = { people: [], cur: null, year: Y0, topic: 'b', read: '' }, A = null, edit = null, timer;
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.people)) S = { ...S, people: v.people.map(clean).filter(Boolean), cur: v.cur, read: v.read === 'novel' ? 'novel' : '' }; else { const w = JSON.parse(localStorage.getItem('pyeongsaeng-saju-v1')); if (w && Array.isArray(w.people)) S = { ...S, people: w.people.map(clean).filter(Boolean), cur: w.cur }; } } catch (e) { /* 저장소를 쓸 수 없으면 메모리에만 둔다 */ }
  function store() { try { localStorage.setItem(KEY, JSON.stringify({ people: S.people, cur: S.cur, read: S.read })); } catch (e) { say('이 화면에서는 명단이 저장되지 않습니다. 명단 저장으로 보관하세요.'); } }
  function clean(p) { // 불러온 자료 검증
    if (!p || typeof p !== 'object') return null; const n = (v, a, b) => Number.isInteger(+v) && +v >= a && +v <= b ? +v : null, y = n(p.y, 1900, 2100), m = n(p.m, 1, 12), d = n(p.d, 1, 31); if (!y || !m || !d) return null;
    const lon = +p.lon >= 60 && +p.lon <= 180 ? +p.lon : 127.5, one = (v, L, x) => L.includes(v) ? v : x;
    return { id: String(p.id || Math.random().toString(36).slice(2)), name: String(p.name || '이름 없음').slice(0, 20), sex: one(p.sex, ['male', 'female'], 'female'), cal: one(p.cal, ['solar', 'lunar', 'leap'], 'solar'), y, m, d, h: n(p.h, 0, 23) ?? 12, mi: n(p.mi, 0, 59) ?? 0, unknown: !!p.unknown, place: String(p.place || '').slice(0, 30), lon, marital: one(p.marital, ['', 'single', 'married'], ''), solarTime: p.solarTime !== false, jasi: one(p.jasi, ['jasi', 'midnight', 'splitJasi'], 'jasi'), yong: one(p.yong, ['', ...E.EL], '') };
  }
  const list = () => S.people.length ? S.people : SAMPLES, who = () => list().find(p => p.id === S.cur) || list()[0];
  function say(t, ms = 5000) { const m = $('msg'); m.textContent = t; m.hidden = false; clearTimeout(timer); if (ms) timer = setTimeout(() => m.hidden = true, ms); }
  const tag = c => c.fill && c.fill !== 'FFFFFF' ? `<span class="tag" style="background:#${c.fill}">${esc(c.t)}</span>` : rich(c.t);
  function html(bs) {
    let o = '', ul = false; for (const b of bs) { if (b.k !== 'li' && ul) { o += '</ul>'; ul = false; }
      if (b.k === 'h1') o += `<h2>${esc(b.t.replace(/^\d+\. /, ''))}</h2>`; if (b.k === 'h2') o += `<h3>${esc(b.t)}</h3>`; if (b.k === 'p') o += `<p${b.small ? ' class="small"' : ''}>${rich(b.t)}</p>`; if (b.k === 'li') { if (!ul) { o += '<ul>'; ul = true; } o += `<li>${rich(b.t)}</li>`; }
      if (b.k === 'bars') o += b.rows.map(([n, v, l]) => `<div class="bn"><span>${esc(n)}</span><div class="bar"><i style="width:${v}%"></i></div><b>${esc(l)}</b></div>`).join('');
      if (b.k === 'table') { const c = i => (b.center || []).includes(i) ? ' class="c"' : ''; o += `<div class="scroll"><table class="${b.grid ? 'gr' : b.wide || (b.head && b.w.length > 2 && Math.max(...b.w) >= 3.4) ? 'st' : ''}" style="--mw:${b.grid ? b.w.length * 4.2 : b.w.length > 5 ? 38 : b.w.length > 3 ? 31 : b.w.length > 2 ? 22 : 0}rem"><colgroup>${b.w.map(x => `<col style="width:${(x / b.w.reduce((m, n) => m + n, 0) * 100).toFixed(1)}%">`).join('')}</colgroup>${b.head ? `<thead><tr>${b.head.map((h, i) => `<th${c(i)}>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.rows.map(r => `<tr>${r.map((x, i) => `<td${c(i)}${b.head ? ` data-l="${esc(b.head[i])}"` : ''}><div>${typeof x === 'object' ? tag(x) : i === 0 && b.label ? `<b>${esc(x)}</b>` : rich(x)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
    } return o + (ul ? '</ul>' : '');
  }
  const kin = a => { a.kin = list().filter(p => p.id !== a.q.id); return a; };
  const grade = r => `<span class="tag" style="background:#${Report.GC[r.grade]}">${r.grade}</span>`;
  function lifeView() {
    const chart = `<svg id="chart" role="img" aria-label="연도별 종합 지수 그래프"></svg><p class="small">파란색은 60점 이상, 빨간색은 60점 미만입니다. 본인의 평생 안에서 비교한 상대값입니다.</p>`;
    const ten = Report.model(A).filter((b, i, a) => { const h = a.findIndex(x => x.k === 'h1' && x.t.startsWith('7.')); const e = a.findIndex(x => x.k === 'h1' && x.t.startsWith('8.')); return i >= h && i < e; });
    return `<h2>평생 운세</h2><p><b>앞으로의 상승기는 ${A.hi.join('·')}년, 신중해야 할 해는 ${A.low.join('·')}년입니다.</b></p>${chart}${html(ten)}<h2>연도별 평생 운세표</h2><div class="rows">` + A.life.map(r => `<div class="row${r.y === A.year ? ' now' : ''}"${r.y === A.year ? ' id="nowrow"' : ''}><div><b>${r.y}</b><div class="s">만 ${r.age}세</div></div><div><span class="han">${E.hj(r.g)}</span> ${r.g} <span class="s">대운 ${r.dw}</span><div class="bar"><i class="${r.score < 60 ? 'lo' : ''}" style="width:${r.score}%"></i></div></div><div style="text-align:right"><b>${r.score}</b><br>${grade(r)}</div><div class="t s">${esc(Report.flow(r))}</div></div>`).join('') + '</div>';
  }
  const isM = k => !'bwvpc'.includes(k), tName = k => isM(k) ? More.name(k, A.sen) : A.TN[k], tLine = (k, r) => isM(k) ? More.line(k, r, A.c, A.sen) : Text.line(k, r, A.c, A.sen);
  let D = { y: 0, m: 0, k: 'v' }, X = { b: null, t: 'love', off: [] };
  const DOOR = [['me', '나를 알기', '성격, 일, 돈, 건강', ['나', '일', '돈', '건강']], ['you', '상대를 알기', '연애, 결혼, 사람', ['인연']], ['when', '때를 알기', '올해, 이사, 여행', ['총운', '생활', '때']]];
  let door = 'me'; const faq = () => More.faq(A), qBtn = (x, L) => `<button class="q" data-qi="${L.indexOf(x)}">${esc(x.q)}</button>`;
  // 연령대별로 관심이 높은 주제(2026년 조사 자료 참고). 해당 질문이 없으면 BASE에서 채운다.
  const TOP = { 10: [/시험이나/, /장점과 단점/, /^친구와/, /남이 보는/, /전체 운/, /전성기/], 20: [/좋은 인연은|부부 사이/, /^연상과|자녀운/, /취업은 언제/, /돈은 언제/, /남이 보는/, /전체 운/], 30: [/결혼은 언제|부부 사이/, /전성기/, /돈은 언제/, /직장에서/, /개인사업/, /좋은 인연은|자녀 교육/], 40: [/돈은 언제/, /부부 사이|좋은 인연은/, /자녀 교육|^연상과/, /자녀운/, /건강은/, /전체 운/], 50: [/돈은 언제/, /부부 사이|좋은 인연은/, /개인사업/, /동업해도/, /퇴직 후/, /건강은/], 60: [/건강은/, /돈은 언제/, /말년운|돈이 새는/, /퇴직 후|새로 배우기/, /^앞으로 사람들과/, /자녀/] };
  const BASE = [/전체 운/, /건강은/, /돈은 언제/, /장점과 단점/, /남이 보는/, /색·숫자/, /귀인은/];
  const ageG = () => A.now.age < 19 ? 10 : Math.max(20, Math.min(60, Math.floor(A.now.age / 10) * 10)), ageT = () => A.now.age < 13 ? '' : ageG() === 60 ? '60대 이상이 ' : `${ageG()}대가 `;
  const topQ = (L, n) => [...new Set([...TOP[ageG()], ...BASE].map(t => L.find(x => t.test(x.q))).filter(Boolean))].slice(0, n);
  const f0 = () => Face.of(A.q), other = () => list().filter(p => p.id !== A.q.id).find(p => p.id === X.b) || list().find(p => p.id !== A.q.id);
  function askView() {
    const L = faq(), d = DOOR.find(x => x[0] === door), o = other(), pic = { me: Face.svg(f0()), you: o ? Face.svg(Face.of(o)) : `<svg viewBox="0 0 24 24" fill="none" stroke="#17203d" stroke-width="1.6">${ICON.us}</svg>`, when: `<svg viewBox="0 0 24 24" fill="none" stroke="#17203d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4"/></svg>` }, all = Object.values(Face.PAL).map(x => x.bg), b1 = f0().pal.bg, b2 = o && Face.of(o).pal.bg !== b1 ? Face.of(o).pal.bg : all.find(x => x !== b1), bg = { me: b1, you: b2, when: all.find(x => x !== b1 && x !== b2) };
    return `<h2>무엇이 궁금하세요?</h2><div class="door">${DOOR.map(([k, n, t]) => `<button data-door="${k}" aria-pressed="${k === door}" style="background:${bg[k]}">${pic[k]}<b>${n.replace(' ', '<br>')}</b><span>${t}</span></button>`).join('')}</div>` +
      d[3].filter(g => L.some(x => x.g === g)).map(g => `<h3>${esc(More.QG[g])}</h3><div class="qs">${L.filter(x => x.g === g).map(x => qBtn(x, L)).join('')}</div>`).join('') + (door === 'you' && o ? `<h3>둘의 궁합</h3>${duo(o)}` : '');
  }
  const NM = ['', 'sad', 'worry', '', 'happy', 'star'], read = (E, o) => S.read ? Toon.novel(E, f0(), o) : Toon.draw(E, f0(), o);
  const modes = () => `<div class="seg md" role="group" aria-label="보는 방식"><button data-rd="" aria-pressed="${!S.read}">만화로</button><button data-rd="novel" aria-pressed="${!!S.read}">소설로</button></div>`;
  function openQ(i) { // 두 칸 만화로 답하고, 이유는 접어 둔다
    const L = faq(), x = L[i]; if (!x) return; const f = f0(), ks = x.k && !(A.sen && 'roji'.includes(x.k)), more = L.filter(y => y.g === x.g && y !== x).slice(0, 2), n = ks && x.k !== 'c' ? tLine(x.k, A.now).n : 3;
    $('qh').textContent = x.q;
    $('qb').innerHTML = Toon.draw(Toon.ask(f, x.q, x.a, n >= 4 ? 'happy' : n === 3 ? '' : 'worry'), f) + (ks && x.k !== 'c' ? `<h3>${esc(tName(x.k))} 5년 표정</h3><ol class="five">${A.fut.slice(0, 5).map(r => { const n = tLine(x.k, r).n; return `<li${r.y === A.year ? ' class="on"' : ''} aria-label="${r.y}년 별 ${n}개">${Face.svg(f, '', NM[n] || '')}${r.y}</li>`; }).join('')}</ol>` : '') + `<details><summary>왜 그럴까?</summary><p>${esc(x.r)}</p></details>` + (more.length ? `<div class="qs">${more.map(y => qBtn(y, L)).join('')}</div>` : '') + `<div class="end">${ks ? `<button data-go="${x.k}">해마다 보기</button>` : ''}<button class="go" data-close="1">닫기</button></div>`;
    if (!$('qs').open) $('qs').showModal(); $('qs').scrollTop = 0;
  }
  function duo(p, r) { // 나와 상대가 마주 보는 그림
    const a = f0(), b = Face.of(p); r = r || More.match(A, Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, A.year))), X.t === 'love' && (old(p) < 19 || A.now.age < 19) ? 'family' : X.t); const side = (q, f, n) => `<div style="background:${f.pal.bg}"><p><small>${n}</small>${esc(q.name)}<small>${f.name}</small></p>${Face.svg(f)}</div>`;
    return `<button class="duo go2" data-duo="${esc(p.id)}" aria-label="${esc(A.q.name)} 님과 ${esc(p.name)} 님의 궁합 ${r.score}점, 자세히 보기">${side(A.q, a, '나')}${side(p, b, '상대')}<div class="sc" style="padding:0;min-height:0">${r.score}<span>${r.grade}</span></div></button>`;
  }
  function homeView() {
    const L = faq(), f = f0(), n = new Date(), td = More.days(A, n.getFullYear(), n.getMonth() + 1, 'n')[n.getDate() - 1], T = Toon.DAY[td.n - 1], o = other();
    const cov = (id, i) => { const E = Toon.ep(id, A), c = Toon.COVER[id], bg = E.panels[0].bg === E.panels[1].bg ? Toon.BG.k : [f.pal.bg, Toon.BG.t, Toon.BG.h, Toon.BG.s, Toon.BG.m][i]; return `<a class="cov${i ? '' : ' first'}" href="#ep-${id}" style="--b:${bg}"><small>${i + 1}화</small><b>${esc(E.t)}</b>${Face.toon(f, ...c)}</a>`; };
    return `<h2>${esc(A.q.name)} 편</h2><div class="covs">${Toon.ID.map(cov).join('')}<a class="cov" href="#match" style="--b:${Toon.BG.k}"><small>특별편</small><b>너와 나의 케미</b><span class="tw">${Face.toon(f, 'happy', 'wave')}${o ? Face.toon(Face.of(o), 'happy', 'wave') : ''}</span></a></div>` +
      `<h2>오늘의 한 컷</h2>` + Toon.draw({ panels: [Toon.p(td.n >= 4 ? 't' : td.n === 3 ? 'm' : 's', { cap: `${n.getMonth() + 1}월 ${n.getDate()}일 ${td.wd}요일`, fx: td.n >= 4 ? 'ray' : 'dot', c: [['h', T[1], T[2] ? 'hold' : 'hip', T[2]]], s: [['h', T[0]]] })] }, f) +
      `<h2>${ageT()}많이 묻는 질문</h2><div class="ask">${topQ(L, 5).map(x => `<button data-qi="${L.indexOf(x)}">${esc(x.q)}</button>`).join('')}<a href="#ask">질문 ${L.length}개 모두 보기</a></div><button class="wide" data-sv="1">PDF·Word로 저장</button>`;
  }
  function epView(id) {
    const E = Toon.ep(id, A), i = Toon.ID.indexOf(id), nx = Toon.ID[i + 1], N = nx ? Toon.ep(nx, A) : { t: '너와 나의 케미' }, c = nx ? Toon.COVER[nx] : ['love', 'wave', ''];
    return `<div class="eph"><a href="#home" aria-label="목록으로">‹</a><h2><small>${i + 1}화</small>${esc(E.t)}</h2></div>${modes()}${read(E)}<section class="sum"><h3>세 줄 요약</h3><ul>${E.sum.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>${E.note ? `<p class="small">${esc(E.note)}</p>` : ''}<a class="next" href="#${nx ? 'ep-' + nx : 'match'}"><span><small>${nx ? '다음 화' : '특별편'}</small>${esc(N.t)}</span>${Face.toon(f0(), ...c)}</a><div class="two"><button data-mo="${E.more}">글로 자세히</button><button data-sv="1">PDF·Word 저장</button></div>`;
  }
  const old = p => new Date().getFullYear() - p.y;
  const famOf = () => list().filter(p => !X.off.includes(p.id)).map(p => Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, A.year))));
  const crewPick = () => `<div class="crew">${list().map(p => { const f = Face.of(p); return `<button data-f="${esc(p.id)}" aria-pressed="${!X.off.includes(p.id)}"><span class="fc" style="background:${f.pal.bg}">${Face.svg(f)}</span>${esc(p.name)}</button>`; }).join('')}</div>`;
  function famView() {
    const L = famOf(); return `<h2>다 같이 보는 궁합</h2><p>얼굴을 눌러 함께 볼 사람을 고르세요.</p>${crewPick()}` + (L.length < 2 ? '<p>두 명 이상 골라야 궁합을 볼 수 있습니다.</p>' : html(Nature.famBlocks(L)) + '<div class="seg"><button class="go" data-fx="pdf">PDF로 저장</button><button class="go" data-fx="word">Word로 저장</button></div>');
  }
  function pairView() {
    const L = list().filter(p => p.id !== A.q.id); if (!L.length) return '<h2>둘이서 보는 궁합</h2><p>연인, 친구, 동료를 추가하면 둘이 얼마나 맞는지 볼 수 있습니다.</p><button class="go" data-add="1">상대 추가하기</button>';
    const p = L.find(x => x.id === X.b) || L[0], kid = old(p) < 19 || old(A.q) < 19; X.b = p.id; const TY = { love: '연인·부부', family: '가족', work: '동업·직장', friend: '친구' }; if (kid && (X.t === 'love' || X.t === 'work')) X.t = 'family';
    const B = Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, A.year))), r = More.match(A, B, X.t), ul = a => a.length ? `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p>특별히 두드러지는 점은 없습니다.</p>';
    return `<div class="g2 pickb"><div class="f"><label for="mb">상대</label><select id="mb">${L.map(x => `<option value="${esc(x.id)}"${x.id === p.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div><div class="f"><label for="mt">관계</label><select id="mt">${Object.entries(TY).filter(([k]) => !(kid && (k === 'love' || k === 'work'))).map(([k, n]) => `<option value="${k}"${k === X.t ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>${modes()}${read(Toon.match(A, B, r, X.t))}<h3>잘 맞는 점</h3>${ul(r.good)}<h3>배려할 점</h3>${ul(r.care)}<p class="small">궁합은 일간·일지·띠·용신을 견준 참고 자료입니다. 관계의 결정은 서로의 대화와 존중을 기준으로 하세요.</p>`;
  }
  function dayView() {
    const n = new Date(); if (!D.y) D = { ...D, y: n.getFullYear(), m: n.getMonth() + 1 }; const ks = Object.keys(More.USE).filter(k => !(A.now.age < 19 && 'webj'.includes(k)) && !(A.sen && k === 'j')); if (!ks.includes(D.k)) D.k = ks[0];
    const L = More.days(A, D.y, D.m, D.k), from = D.y === n.getFullYear() && D.m === n.getMonth() + 1 ? n.getDate() : 1, best = L.filter(r => r.d >= from).sort((a, b) => b.v - a.v).slice(0, 5).map(r => r.d), td = More.days(A, n.getFullYear(), n.getMonth() + 1, 'n')[n.getDate() - 1], word = ['무리하지 말고 쉬어 가는 날', '말과 지출을 줄이는 날', '평소대로 차분히 보내는 날', '미뤄 둔 일을 하기 좋은 날', '중요한 일을 추진하기 좋은 날'];
    return `<h2>오늘의 운세</h2><div class="note"><b>${n.getMonth() + 1}월 ${n.getDate()}일(${td.wd}) ${E.hj(td.g)}일 ${Report.star(td.n)}</b><br>${word[td.n - 1]}입니다. ${esc(Text.KEY[td.x.a])}의 기운이 들어옵니다.</div><h2>좋은 날 고르기</h2><div class="seg">${ks.map(k => `<button data-u="${k}" aria-pressed="${k === D.k}">${More.USE[k]}</button>`).join('')}</div>
    <div class="mon"><button data-m="-1" aria-label="이전 달">‹</button><output>${D.y}년 ${D.m}월</output><button data-m="1" aria-label="다음 달">›</button></div><p><b>${More.USE[D.k]}에 좋은 날: ${best.sort((a, b) => a - b).map(d => d + '일').join(', ')}</b></p><div class="rows">` + L.map(r => `<div class="row${best.includes(r.d) ? ' now' : ''}"><div><b>${r.d}일 (${r.wd})</b><div class="s">음 ${r.lunar}</div></div><div><span class="han">${E.hj(r.g)}</span> ${r.g} <span class="s">${esc(r.tag)}</span>${r.son && D.k === 'v' ? '<br><span class="tag" style="background:#E6F0FB">손 없는 날</span>' : ''}</div><div>${tag({ t: Report.star(r.n), fill: Report.SF[r.n] })}</div></div>`).join('') + '</div><p class="small">그달 안에서 비교한 상대 평가입니다. 가족의 일정과 계약 조건을 먼저 확인하세요.</p>';
  }
  function topicView() {
    const mk = More.keys(A), all = ['b', 'w', 'v', 'p', 'c', ...mk]; if (!all.includes(S.topic)) S.topic = 'b'; const k = S.topic, p = A.pick(k).join(', '), q = A.pick(k, 1).join(', '); return `<h2>${A.year}~${A.end}년 분야별 운세</h2><div class="seg">${all.map(x => `<button data-k="${x}" aria-pressed="${x === k}">${tName(x)}</button>`).join('')}</div><p>${k === 'c' ? `<b>특히 살필 해는 ${p}년입니다.</b>` : p ? `<b>유리한 해는 ${p}년</b>, 신중해야 할 해는 ${q}년입니다.` : '성장기에 해당합니다.'}</p><div class="rows">` +
      A.fut.map(r => { const l = tLine(k, r), v = k === 'c' ? { t: Report.CL[r.s.c], fill: Report.CF[r.s.c] } : { t: Report.star(l.n), fill: Report.SF[l.n] }; return `<div class="row${r.y === A.year ? ' now' : ''}"><div><b>${r.y}</b><div class="s">${E.hj(r.g)} ${r.g}</div></div><div><b>${esc(l.a)}</b></div><div>${tag(v)}</div><div class="t">${esc(l.t)}</div></div>`; }).join('') + '</div>';
  }
  function draw() { const s = $('chart'); if (!s) return; const W = s.clientWidth, H = 230, L = A.life, w = (W - 34) / L.length, y = v => 14 + (95 - v) * 2.75; s.setAttribute('viewBox', `0 0 ${W} ${H}`); let o = ''; for (const v of [40, 60, 80]) o += `<line x1="30" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="24" y="${y(v) + 4}" text-anchor="end" font-size="13" fill="var(--soft)">${v}</text>`; const step = W < 520 ? 20 : 10;
    L.forEach((r, i) => { const x = 32 + i * w, t = Math.min(y(r.score), y(60)); o += `<rect x="${x + w * .12}" y="${t}" width="${w * .76}" height="${Math.max(1.5, Math.abs(y(r.score) - y(60)))}" fill="${r.score >= 60 ? '#2f6df0' : '#f0483e'}"${r.y === A.year ? ' stroke="var(--ink)" stroke-width="1.5"' : ''}><title>${r.y}년 ${r.score}점 ${r.grade}</title></rect>`; if (r.y % step === 0) o += `<text x="${x + w / 2}" y="${H - 6}" text-anchor="middle" font-size="13" fill="var(--soft)">${r.y}</text>`; }); s.innerHTML = o; }
  const ro = new ResizeObserver(() => draw());
  const hop = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); hop.unobserve(e.target); } }), { threshold: .45 }); // 칸이 보이면 한 번 폴짝
  const subs = NAV.flatMap(n => n[2].map(x => [x[0], n]));
  function tab() { const h = location.hash.slice(1); return subs.some(x => x[0] === h) ? h : 'home'; }
  function pillars() { const c = A.c, names = ['연주', '월주', '일주', '시주']; return `<div class="ps">${[3, 2, 1, 0].map(i => { const p = c.ps[i]; return `<div class="pl"><small>${names[i]}</small>${p ? [[p[0], E.sh(p[0]), E.sEl(p[0])], [p[1], E.bh(p[1]), E.bEl(p[1])]].map(([k, h, e]) => `<div class="g e${e}"><span class="han">${h}</span><span>${k} ${e}</span></div>`).join('') : '<div class="g" style="background:var(--pale);color:inherit"><span class="han">?</span><span>시각</span></div><div class="g" style="background:var(--pale);color:inherit"><span class="han">?</span><span>모름</span></div>'}</div>`; }).join('')}</div>`; }
  function view() {
    if (!A) return; const t = tab(), nav = subs.find(x => x[0] === t)[1]; document.body.dataset.t = t.startsWith('ep-') ? 'ep' : nav[0];
    $('tabs').innerHTML = NAV.map(([k, n, L]) => `<a href="#${L[0][0]}"${k === nav[0] ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>${n}</a>`).join('');
    const m = Report.model(A), sec = (...ns) => { const o = []; let on = false; for (const b of m) { if (b.k === 'h1') on = ns.includes(parseInt(b.t, 10)); if (on) o.push(b); } return html(o); };
    const seg = nav[0] !== 'home' && nav[2].length > 1 ? `<div class="seg">${nav[2].map(([k, n]) => `<a href="#${k}"${k === t ? ' aria-current="page"' : ''}>${k === 'year' ? A.year + '년' : k === 'career' && (A.sen || A.now.age < 19) ? (A.sen ? '활동' : '진로') : n}</a>`).join('')}</div>` : '';
    const smp = A.q.sample && t === 'home' ? '<div class="note"><b>예시 주인공입니다. 내 만화는?</b><button class="go" data-add="1">내 정보 넣기</button></div>' : '';
    $('view').innerHTML = smp + seg + (t === 'home' ? homeView() : t.startsWith('ep-') ? epView(t.slice(3)) : t === 'ask' ? askView() : t === 'chart' ? '<h2>사주 여덟 글자</h2>' + pillars() + `<p>${esc(Report.birth(A))}${A.q.place ? ', ' + esc(A.q.place) : ''}</p>` + sec(2, 3, 13) : t === 'nature' ? sec(10) : t === 'career' ? sec(11) + (A.sen || A.now.age < 19 ? '' : '<div class="seg"><button data-go="o">직업운 연도별</button><button data-go="j">취업운 연도별</button><button data-go="i">이직운 연도별</button></div>') : t === 'luck' ? sec(4) : t === 'year' ? sec(1, 5) : t === 'life' ? lifeView() : t === 'topics' ? topicView() : t === 'match' ? pairView() : t === 'crew' ? famView() : dayView());
    hop.disconnect(); $('view').querySelectorAll('.pn').forEach(x => hop.observe(x));
    ro.disconnect(); if ($('chart')) { ro.observe($('chart')); draw(); }
  }
  function render(top) {
    const q = who(); S.cur = q.id; S.year = Math.max(q.y + (q.cal === 'solar' ? 0 : 1), Math.min(q.y + 98, S.year));
    try { A = kin(Report.analyze(q, S.year)); } catch (e) { say('풀이를 만들지 못했습니다: ' + e.message, 9000); return; }
    const f = f0(), R = document.documentElement.style; R.setProperty('--me', f.pal.bg); R.setProperty('--mef', f.el === '금' ? '#8F86E0' : f.el === '수' ? '#3D6FE8' : f.pal.f); document.querySelector('meta[name=theme-color]').content = f.pal.bg;
    $('nm').textContent = `${q.name} 님은`; $('an1').innerHTML = f.name.split(' ').map(x => `<span>${esc(x)}</span>`).join(' '); $('one').textContent = Toon.TYPE[Nature.nature(A).top][0]; const z = A.c.ps[0][1], lz = '자축인묘진사오미신유술해'[(A.c.lunar.year + 8) % 12]; $('why').textContent = `태어난 날(${A.c.ps[2]}일) 기준, 띠는 ${Face.NAME[z]}띠${z === lz ? '' : '(입춘 기준)'}`; $('fc1').innerHTML = Face.toon(f, 'happy', 'wave');
    $('yo').textContent = `${A.year}년 ${A.now.score}점 ${A.now.grade}`; $('y0').hidden = S.year === Y0 || Y0 > q.y + 98 || Y0 < q.y + 1; $('y0').textContent = `${Y0}년으로`;
    view(); if (top) scrollTo(0, 0);
  }
  /* 입력 */
  $('i-place').innerHTML = PLACES.map(p => `<option>${p[0]}</option>`).join('');
  $('towns').innerHTML = [...TOWN.map(x => x[0]), '강원 고성', '경남 고성', '경기 광주'].sort().map(x => `<option value="${x}">`).join('');
  function lonShow() {
    const on = $('i-place').value === '직접 입력', t = $('i-pn').value.trim(), v = on && t ? lonOf(t) : 0; $('pnf').hidden = !on; $('lonf').hidden = !on || !!v || !(t || $('i-lon').value);
    $('pnm').textContent = v ? `경도 ${v}°가 자동으로 적용됩니다.` : /고성/.test(t) ? '‘강원 고성’이나 ‘경남 고성’으로 적어 주세요.' : t ? '목록에 없는 지역입니다. 시·군 이름으로 바꾸거나 아래에 경도를 넣어 주세요.' : '시·군 이름을 적으면 경도를 자동으로 찾습니다. 예: 김해, 충남 공주시';
  } function unk() { $('i-h').disabled = $('i-mi').disabled = $('i-unk').checked; }
  function open(p) {
    edit = p && !p.sample ? p.id : null; $('ft').textContent = edit ? '정보 수정' : '사람 추가'; $('fe').textContent = ''; const v = edit ? p : { name: '', sex: 'female', cal: 'solar', y: '', m: '', d: '', h: '', mi: '', place: '서울', lon: 126.98, marital: '', jasi: 'jasi', yong: '' };
    for (const k of ['name', 'sex', 'cal', 'y', 'm', 'd', 'h', 'mi', 'jasi']) $('i-' + k).value = v[k]; $('i-mar').value = v.marital; $('i-yong').value = v.yong || ''; $('i-unk').checked = !!v.unknown; $('i-sun').checked = v.solarTime !== false;
    const k = PLACES.find(x => x[0] === v.place && x[1]); $('i-place').value = k ? k[0] : '직접 입력'; $('i-pn').value = k ? '' : v.place; $('i-lon').value = k ? '' : v.lon; lonShow(); unk(); $('ld').close(); $('fd').showModal();
  }
  const form = () => { const g = i => $('i-' + i).value.trim(), pl = PLACES.find(x => x[0] === g('place')); return { id: edit || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: g('name'), sex: g('sex'), cal: g('cal'), y: g('y'), m: g('m'), d: g('d'), h: g('h'), mi: g('mi') || '0', unknown: $('i-unk').checked, place: pl[1] ? pl[0] : g('pn'), lon: pl[1] || lonOf(g('pn')) || g('lon'), marital: g('mar'), solarTime: $('i-sun').checked, jasi: g('jasi'), yong: g('yong') }; };
  $('ff').onsubmit = ev => {
    ev.preventDefault(); const f = form(), bad = (t, i) => { $('fe').textContent = t; $(i).focus(); }, num = (v, a, b) => /^\d+$/.test(v) && +v >= a && +v <= b;
    if (!f.name) return bad('이름을 입력하세요.', 'i-name'); if (!num(f.y, 1900, 2100)) return bad('연도는 1900~2100 사이의 네 자리로 입력하세요.', 'i-y'); if (!num(f.m, 1, 12)) return bad('월은 1~12로 입력하세요.', 'i-m'); if (!num(f.d, 1, 31)) return bad('일을 확인하세요.', 'i-d');
    if (!f.unknown && !num(f.h, 0, 23)) return bad('시는 0~23으로 입력하세요. 오후 6시는 18입니다.', 'i-h'); if (!f.unknown && !num(f.mi, 0, 59)) return bad('분은 0~59로 입력하세요.', 'i-mi'); if (!(+f.lon >= 60 && +f.lon <= 180)) return f.place && f.lon ? bad('경도는 60~180 사이의 숫자로 입력하세요.', 'i-lon') : bad(f.place ? '이 지역의 경도를 찾지 못했습니다. 가까운 시·군 이름을 적어 주세요.' : '출생지의 시·군 이름을 적어 주세요.', 'i-pn');
    const p = clean(f); try { Engine.chart(p); } catch (e) { return bad(f.cal === 'leap' ? '그해에는 해당 윤달이 없습니다. 달력 종류를 확인하세요.' : '달력에 없는 날짜입니다. 생년월일을 확인하세요.', 'i-d'); }
    const i = S.people.findIndex(x => x.id === p.id); if (i >= 0) S.people[i] = p; else S.people.push(p); S.cur = p.id; store(); $('fd').close(); location.hash = 'home'; render(true);
  };
  function people() { $('list').innerHTML = S.people.length ? S.people.map((p, i) => `<div class="per"><button data-o="${i}"><span class="fc" style="background:${Face.of(p).pal.bg}">${Face.svg(Face.of(p))}</span><span><b>${esc(p.name)}</b> <small>${Face.of(p).name}</small><small>${p.cal === 'solar' ? '양력' : p.cal === 'leap' ? '음력 윤달' : '음력'} ${p.y}. ${p.m}. ${p.d}. ${p.unknown ? '시각 모름' : `${String(p.h).padStart(2, '0')}:${String(p.mi).padStart(2, '0')}`}</small></span></button><button data-e="${i}" aria-label="${esc(p.name)} 수정">수정</button><button data-x="${i}" aria-label="${esc(p.name)} 삭제">삭제</button></div>`).join('') : '<p>아직 등록한 사람이 없습니다. 새로 추가하거나 명단 파일을 불러오세요.</p>'; }
  $('list').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const { o, e, x } = b.dataset; if (o) { S.cur = S.people[o].id; store(); $('ld').close(); render(true); } if (e) open(S.people[e]); if (x) { const p = S.people[x]; $('cx').textContent = `${p.name} 님의 정보를 이 기기에서 삭제합니다. 되돌릴 수 없습니다.`; $('cy').onclick = () => { S.people = S.people.filter(y => y.id !== p.id); store(); $('cd').close(); people(); render(); }; $('cd').showModal(); } };
  $('people').onclick = () => { people(); $('ld').showModal(); }; $('add').onclick = () => open(); $('fc').onclick = () => $('fd').close(); $('lc').onclick = () => $('ld').close(); $('cn').onclick = () => $('cd').close(); $('i-place').onchange = () => { lonShow(); if (!$('pnf').hidden) $('i-pn').focus(); }; $('i-pn').oninput = lonShow; $('i-unk').onchange = unk;
  $('yp').onclick = () => { S.year--; render(); }; $('yn').onclick = () => { S.year++; render(); }; $('y0').onclick = () => { S.year = Y0; render(); $('yn').focus(); };
  const act = ev => { const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.qi) openQ(+d.qi); else if ('rd' in d) { S.read = d.rd; store(); const y = scrollY; view(); scrollTo(0, y); } else if (d.sv) $('sv').click(); else if (d.mo) { const [h, k] = d.mo.split(':'); if (k) S.topic = k; location.hash = h; } else if (d.close) $('qs').close(); else if (d.add) open(); else if (d.door) { door = d.door; view(); $('view').querySelector(`[data-door=${door}]`).focus({ preventScroll: true }); }
    else if (d.duo) { X.b = d.duo; if (tab() === 'match') return; location.hash = 'match'; } else if (d.k) { S.topic = d.k; view(); } else if (d.go) { S.topic = d.go; if ($('qs').open) $('qs').close(); if (tab() === 'topics') view(); else location.hash = 'topics'; }
    else if (d.f) { X.off = X.off.includes(d.f) ? X.off.filter(x => x !== d.f) : [...X.off, d.f]; view(); } else if (d.fx) { const L = famOf(); out(`우리_궁합_분석서.${d.fx === 'pdf' ? 'pdf' : 'docx'}`, () => Exporter[d.fx]([{ fam: L }])); }
    else if (d.u) { D.k = d.u; view(); } else if (d.m) { const x = new Date(D.y, D.m - 1 + +d.m, 1); if (x.getFullYear() >= 1900 && x.getFullYear() <= 2099) { D.y = x.getFullYear(); D.m = x.getMonth() + 1; view(); } } };
  $('view').onclick = act; $('qs').onclick = ev => { if (ev.target === $('qs')) $('qs').close(); else act(ev); };
  $('sv').onclick = () => { $('vx').textContent = `${A.q.name} 님의 ${A.year}년 분석서를 저장합니다.`; $('vd').showModal(); }; $('vn').onclick = () => $('vd').close();
  $('view').onchange = ev => { if (ev.target.id === 'mb') { X.b = ev.target.value; view(); } if (ev.target.id === 'mt') { X.t = ev.target.value; view(); } };
  $('imp').onclick = () => $('impf').click(); $('impf').onchange = async ev => { try { const v = JSON.parse(await ev.target.files[0].text()), L = (Array.isArray(v) ? v : v.people).map(clean).filter(p => { try { return p && Engine.chart(p); } catch (e) { return false; } }); let n = 0; L.forEach(p => { const same = S.people.findIndex(x => x.id === p.id || (x.name === p.name && x.y === p.y && x.m === p.m && x.d === p.d)); if (same >= 0) S.people[same] = { ...p, id: S.people[same].id }; else S.people.push(p); n++; }); if (n && !S.people.some(p => p.id === S.cur)) S.cur = S.people[0].id; store(); people(); render(); say(`${n}명을 불러왔습니다.`); } catch (e) { say('명단 파일을 읽지 못했습니다. 이 앱에서 저장한 JSON 파일인지 확인하세요.'); } ev.target.value = ''; };
  /* 저장 */
  function ready(file) { $('msg').hidden = true; $('sx').textContent = file.name; $('sy').onclick = async () => { try { await navigator.share({ files: [file] }); $('sd').close(); say('파일을 내보냈습니다.'); } catch (e) { if (e.name !== 'AbortError') say('공유창을 열지 못했습니다. 다시 눌러 주세요.'); } }; $('sd').showModal(); }
  $('sn').onclick = () => $('sd').close();
  let busy = false; async function out(name, make) { if (busy) return; busy = true; const bs = ['pdf', 'doc', 'allb'].map($); bs.forEach(b => b.disabled = true); say('파일을 만드는 중입니다.', 0); await new Promise(r => setTimeout(r, 40)); try { if (typeof pdfMake === 'undefined' || typeof docx === 'undefined' || typeof FONT_VFS === 'undefined') throw new Error('저장 기능을 불러오는 중입니다. 잠시 후 다시 누르세요.'); const r = await Exporter.save(name, await make()); if (r.file) ready(r.file); else say(r); } catch (e) { say(e && e.message ? e.message : '파일을 만들지 못했습니다.', 9000); } busy = false; bs.forEach(b => b.disabled = false); }
  const one = () => `${A.q.name}_사주분석서_${A.year}`, all = () => list().map(p => kin(Report.analyze(p, Math.max(p.y + 1, Math.min(p.y + 98, S.year)))));
  const withFam = () => { const L = all(); return L.length > 1 ? [...L, { fam: L }] : L; };
  $('pdf').onclick = () => { $('vd').close(); out(one() + '.pdf', () => Exporter.pdf([A])); }; $('doc').onclick = () => { $('vd').close(); out(one() + '.docx', () => Exporter.word([A])); };
  $('allb').onclick = () => { $('vd').close(); $('ax').textContent = `등록한 ${list().length}명의 풀이와 궁합을 한 파일로 묶어 저장합니다.`; $('ad').showModal(); };
  document.body.insertAdjacentHTML('beforeend', '<dialog id="ad" aria-labelledby="at"><div class="b"><h2 id="at">모두 저장</h2><p id="ax"></p><div class="end" style="flex-wrap:wrap"><button id="an">취소</button><button class="go" id="ap">PDF로 저장</button><button class="go" id="aw">Word로 저장</button></div></div></dialog>');
  $('an').onclick = () => $('ad').close(); $('ap').onclick = () => { $('ad').close(); out(`모두_사주분석서_${S.year}.pdf`, () => Exporter.pdf(withFam())); }; $('aw').onclick = () => { $('ad').close(); out(`모두_사주분석서_${S.year}.docx`, () => Exporter.word(withFam())); };
  $('exp').onclick = () => S.people.length ? out('사주_명단.json', async () => new Blob([JSON.stringify({ app: '지피지기', people: S.people }, null, 1)], { type: 'application/json' })) : say('저장할 명단이 없습니다.');
  addEventListener('hashchange', () => { view(); scrollTo(0, 0); });
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ year: S.year, topic: S.topic, cur: S.cur, f: $('fd').open ? { ...form(), edit } : null }));
  const start = d => { if (d && d.year) { S.year = d.year; S.topic = d.topic || 'b'; if (d.cur) S.cur = d.cur; } render(); if (d && d.f) { open(); edit = d.f.edit; for (const k of ['name', 'sex', 'cal', 'y', 'm', 'd', 'h', 'mi', 'jasi', 'yong']) $('i-' + k).value = d.f[k]; $('i-unk').checked = d.f.unknown; unk(); } };
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.claude && !window.Capacitor && !window.AndroidApp) navigator.serviceWorker.register('sw.js').catch(() => { /* 오프라인 저장 불가 */ });
}
