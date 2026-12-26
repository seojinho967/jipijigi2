/* 일주 동물 얼굴: 천간이 색을, 지지가 동물을 정한다. 모두 직접 그린 도형이다. */
const Face = (() => {
  const NAME = { 자: '쥐', 축: '소', 인: '호랑이', 묘: '토끼', 진: '용', 사: '뱀', 오: '말', 미: '양', 신: '원숭이', 유: '닭', 술: '개', 해: '돼지' };
  const COLOR = { 목: '푸른', 화: '붉은', 토: '노란', 금: '하얀', 수: '검은' };
  // f 몸, s 밝은 부분, k 선과 눈, bg 화면 바탕
  const PAL = { 목: { f: '#1E9E68', s: '#D6F5E3', k: '#17203D', bg: '#A6E7C6' }, 화: { f: '#F0483E', s: '#FFE0DA', k: '#17203D', bg: '#FFB9AC' }, 토: { f: '#F5AE14', s: '#FFF3CC', k: '#17203D', bg: '#FFE27F' }, 금: { f: '#FFFFFF', s: '#E9E7FB', k: '#17203D', bg: '#C8C3F2' }, 수: { f: '#17203D', s: '#C9DAFF', k: '#17203D', bg: '#8DB2FF' } };
  const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, L = (x, y, a, b, c, t = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${t ? ` transform="rotate(${t} ${x} ${y})"` : ''}/>`, P = (d, c) => `<path d="${d}" fill="${c}"/>`, S = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // 눈: dark 몸이면 흰자를 깐다
  // mood: '' 기본, happy 웃음, star 신남, love 설렘, shock 놀람, sad 시무룩, worry 걱정, angry 화남, sleepy 졸림, cool 선글라스
  let mood = '';
  const eyes = (p, x = 24, y = 104, r = 7, on) => {
    const L = 100 - x, R = 100 + x, dk = p.f === p.k && !on, ec = dk ? '#fff' : p.k, both = f => f(L, 1) + f(R, -1), ball = both(cx => (dk ? C(cx, y, r + 5, '#fff') : '') + C(cx, y, r, p.k) + C(cx + 2.4, y - 2.6, r * .32, '#fff')), O = `stroke="${dk ? '#fff' : p.k}" stroke-width="3" stroke-linejoin="round"`;
    const brow = (a, b) => both((cx, d) => S(`M${cx - 11 * d} ${y - 15 + a}L${cx + 9 * d} ${y - 15 + b}`, ec, 5));
    if (mood === 'happy') return both(cx => S(`M${cx - 11} ${y + 4}Q${cx} ${y - 14} ${cx + 11} ${y + 4}`, ec, 6));
    if (mood === 'sleepy') return both(cx => S(`M${cx - 11} ${y}Q${cx} ${y + 7} ${cx + 11} ${y}`, ec, 6));
    if (mood === 'shock') return both(cx => `<circle cx="${cx}" cy="${y}" r="${r + 9}" fill="#fff" ${O}/>` + C(cx, y, r * .6, '#17203D'));
    if (mood === 'love') return both(cx => `<path d="M${cx} ${y + 14}C${cx - 26} ${y - 4} ${cx - 13} ${y - 20} ${cx} ${y - 7}C${cx + 13} ${y - 20} ${cx + 26} ${y - 4} ${cx} ${y + 14}Z" fill="${p.f === '#F0483E' ? '#fff' : '#F0483E'}" ${O}/>`);
    if (mood === 'star') return both(cx => `<path d="M${cx} ${y - 18}L${cx + 5} ${y - 5}L${cx + 18} ${y}L${cx + 5} ${y + 5}L${cx} ${y + 18}L${cx - 5} ${y + 5}L${cx - 18} ${y}L${cx - 5} ${y - 5}Z" fill="${p.f === '#F5AE14' ? '#fff' : '#FFD84A'}" ${O}/>`);
    if (mood === 'cool') return `<path d="M${L - 19} ${y - 11}H${R + 19}L${R + 15} ${y + 8}Q${R} ${y + 17} ${R - 14} ${y + 8}L${102 + 5} ${y - 3}H${93}L${L + 14} ${y + 8}Q${L} ${y + 17} ${L - 15} ${y + 8}Z" fill="#17203D" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` + S(`M${L - 9} ${y - 3}L${L - 3} ${y + 5}M${R - 9} ${y - 3}L${R - 3} ${y + 5}`, '#8DB2FF', 4);
    return ball + (mood === 'sad' || mood === 'worry' ? brow(3, -4) : mood === 'angry' ? brow(-5, 4) : '');
  };
  const two = g => g + `<g transform="translate(200 0) scale(-1 1)">${g}</g>`; // 좌우 대칭
  const DRAW = {
    자: p => two(C(44, 62, 36, p.f) + C(44, 62, 21, p.s)) + P('M100 48C150 48 168 84 164 118C160 156 126 186 100 186C74 186 40 156 36 118C32 84 50 48 100 48Z', p.f) + L(100, 158, 30, 22, p.s) + eyes(p, 28, 112) + L(100, 144, 9, 7, p.k) + two(S('M62 150L30 144M63 160L34 164', p.f === p.k ? '#fff' : p.k, 3)) + S('M100 151V160', p.k, 4),
    축: p => two(P('M62 58C34 60 18 44 20 18C34 34 52 34 74 40Z', p.s) + L(30, 88, 26, 14, p.f, 18) + L(32, 89, 14, 7, p.s, 18)) + P('M52 50Q100 34 148 50Q160 90 148 130Q140 184 100 184Q60 184 52 130Q40 90 52 50Z', p.f) + L(100, 152, 46, 32, p.s) + eyes(p, 28, 98) + two(L(84, 148, 6, 8, p.k)) + S('M86 167Q100 175 114 167', p.k, 4) + P('M84 46Q100 74 116 46Q100 38 84 46Z', p.s),
    인: p => two(C(46, 56, 25, p.f) + C(46, 56, 13, p.s)) + P('M100 40C156 40 172 78 172 114C172 160 138 186 100 186C62 186 28 160 28 114C28 78 44 40 100 40Z', p.f) + two(L(82, 146, 24, 19, p.s)) + L(100, 160, 22, 18, p.s) + eyes(p, 32, 108) + P('M88 130H112L100 144Z', p.k) + S('M100 144V152M100 152Q90 162 80 156M100 152Q110 162 120 156', p.k, 4) + S('M84 56H116M88 68H112M100 50V80', p.f === p.k ? p.s : p.k, 6) + two(S('M32 102L50 106M32 122L49 121', p.f === p.k ? p.s : p.k, 6)),
    묘: p => two(P('M62 82C36 60 30 14 52 4C76 0 88 40 88 76Z', p.f) + P('M66 72C50 54 44 24 54 17C68 18 76 46 78 72Z', p.s)) + P('M100 60C150 60 166 92 166 124C166 164 134 188 100 188C66 188 34 164 34 124C34 92 50 60 100 60Z', p.f) + two(L(85, 152, 20, 16, p.s)) + eyes(p, 32, 120) + P('M91 134H109L100 144Z', p.k) + S('M100 144V150M100 150Q92 158 85 153M100 150Q108 158 115 153', p.k, 4) + P('M92 158H108V170Q100 174 92 170Z', '#fff'),
    진: p => two(S('M72 52Q62 30 40 26M60 34Q58 20 64 10', p.s, 9) + P('M44 70L12 66L38 88L10 98L38 108L20 128L48 126Z', p.s)) + P('M100 44C142 44 158 70 154 100C152 118 146 126 146 146C146 174 126 188 100 188C74 188 54 174 54 146C54 126 48 118 46 100C42 70 58 44 100 44Z', p.f) + L(100, 154, 42, 28, p.s) + eyes(p, 27, 98) + two(L(84, 145, 6, 5, p.k) + S('M62 150Q30 150 22 178', p.f === p.k ? p.f : p.k, 4) + S('M60 82L82 88', p.f === p.k ? '#fff' : p.k, 5)) + S('M78 166Q100 178 122 166', p.k, 4) + P('M92 60L100 48L108 60L100 72Z', p.s),
    사: p => S('M34 184Q12 150 48 142Q152 134 164 164Q170 190 100 188', p.f, 24) + P('M100 36C146 36 160 66 154 98C150 130 128 150 100 150C72 150 50 130 46 98C40 66 54 36 100 36Z', p.f) + L(100, 122, 30, 20, p.s) + eyes(p, 28, 88) + two(C(91, 114, 3, p.k)) + S('M78 126Q100 138 122 126', p.k, 4) + S('M100 134V154M100 154L92 164M100 154L108 164', '#F0483E' === p.f ? p.k : '#F0483E', 4) + P('M86 52L100 42L114 52L100 66Z', p.s),
    오: p => two(P('M60 62L56 16L88 44Z', p.f) + P('M66 50L64 32L78 45Z', p.s)) + P('M100 34C138 34 150 60 146 96C144 118 140 130 140 150C140 178 122 192 100 192C78 192 60 178 60 150C60 130 56 118 54 96C50 60 62 34 100 34Z', p.f) + P('M100 54L109 100Q112 126 100 132Q88 126 91 100Z', p.s) + L(100, 162, 36, 26, p.s) + eyes(p, 30, 98) + two(L(86, 156, 5, 7, p.k)) + S('M86 175Q100 181 114 175', p.k, 4) + P('M100 20C120 22 126 44 112 66C108 54 104 50 98 74C84 62 78 34 100 20Z', p.f === p.k ? p.s : p.k),
    미: p => [[60, 62, 27], [100, 46, 31], [140, 62, 27], [40, 96, 24], [160, 96, 24], [46, 132, 22], [154, 132, 22]].map(c => C(...c, p.f)).join('') + two(L(36, 112, 20, 11, p.s, -16)) + P('M100 74C136 74 146 98 144 124C142 162 122 186 100 186C78 186 58 162 56 124C54 98 64 74 100 74Z', p.s) + [[80, 74, 17], [102, 68, 19], [122, 75, 16]].map(c => C(...c, p.f)).join('') + eyes(p, 24, 122, 7, 1) + S('M91 146L100 154L109 146M100 154V163M100 163Q92 170 86 166M100 163Q108 170 114 166', p.k, 4),
    신: p => two(C(30, 106, 25, p.f) + C(30, 106, 13, p.s)) + P('M100 36C150 36 168 72 168 110C168 156 138 186 100 186C62 186 32 156 32 110C32 72 50 36 100 36Z', p.f) + two(C(76, 98, 30, p.s)) + L(100, 144, 46, 36, p.s) + P('M88 38Q92 16 112 18Q106 26 114 38Z', p.f) + eyes(p, 24, 102, 7, 1) + two(L(93, 130, 3.5, 4.5, p.k)) + S('M78 148Q100 168 122 148', p.k, 4.5),
    유: p => C(80, 36, 17, p.f === '#F0483E' ? '#17203D' : '#F0483E') + C(102, 26, 19, p.f === '#F0483E' ? '#17203D' : '#F0483E') + C(124, 38, 16, p.f === '#F0483E' ? '#17203D' : '#F0483E') + P('M100 42C146 42 160 78 162 112C164 158 138 188 100 188C62 188 36 158 38 112C40 78 54 42 100 42Z', p.f) + two(L(66, 134, 16, 11, p.s)) + eyes(p, 32, 104) + P('M76 122Q100 104 124 122Q112 142 100 146Q88 142 76 122Z', p.f === '#F5AE14' ? '#fff' : '#F5AE14') + S('M78 122H122', p.k, 3.5) + two(P('M100 146Q84 150 88 166Q98 172 100 156Z', p.f === '#F0483E' ? '#17203D' : '#F0483E')),
    술: p => P('M100 38C150 38 162 74 162 110C162 156 136 186 100 186C64 186 38 156 38 110C38 74 50 38 100 38Z', p.f) + two(P('M66 42C32 38 14 76 24 118C30 140 50 134 54 108C56 84 60 66 78 52Z', p.f === p.k ? p.s : p.k)) + L(100, 148, 40, 32, p.s) + P('M91 44H109L106 124H94Z', p.s) + eyes(p, 30, 104) + L(100, 134, 14, 10, p.k) + S('M100 144V154M100 154Q88 166 78 157M100 154Q112 166 122 157', p.k, 4) + P('M92 162Q100 184 108 162Q100 166 92 162Z', p.f === '#F0483E' ? '#17203D' : '#F0483E'),
    해: p => two(P('M42 84L36 32L84 50Z', p.f) + P('M50 70L47 46L70 55Z', p.s)) + P('M100 44C152 44 172 78 172 116C172 160 140 186 100 186C60 186 28 160 28 116C28 78 48 44 100 44Z', p.f) + L(100, 138, 34, 25, p.s) + two(L(88, 138, 6, 9, p.k)) + eyes(p, 40, 106) + S('M86 172Q100 180 114 172', p.f === p.k ? '#fff' : p.k, 4)
  };
  const memo = {};
  function of(q) { const k = [q.y, q.m, q.d, q.h, q.mi, q.cal, q.lon, q.jasi, q.solarTime, q.unknown].join(); if (memo[k]) return memo[k]; const c = Engine.chart(q), g = c.ps[2], el = Engine.sEl(g[0]); return memo[k] = { g, el, animal: NAME[g[1]], name: COLOR[el] + ' ' + NAME[g[1]], pal: PAL[el] }; }
  const svg = (f, cls = '', m = '') => { mood = m; const o = `<svg class="face ${cls}" viewBox="0 0 200 200" aria-hidden="true">${DRAW[f.g[1]](f.pal)}</svg>`; mood = ''; return o; };
  /* 만화용 전신: 얼굴 + 몸 + 팔 동작 + 소품 */
  const INK = '#17203D', W3 = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const PROP = {
    coin: `<g ${W3}><circle cx="100" cy="246" r="27" fill="#FFD84A"/></g>` + S('M87 238L93 256L100 240L107 256L113 238M85 246H115', INK, 4),
    heart: `<path d="M100 278C52 246 74 212 100 234C126 212 148 246 100 278Z" fill="#F0483E" ${W3}/>`,
    phone: `<rect x="82" y="214" width="36" height="60" rx="7" fill="#17203D" ${W3}/><rect x="87" y="221" width="26" height="42" rx="2" fill="#8DB2FF"/>` + C(113, 219, 9, '#F0483E'),
    laptop: `<rect x="62" y="218" width="76" height="48" rx="6" fill="#C9DAFF" ${W3}/><path d="M50 268H150L142 280H58Z" fill="#fff" ${W3}/>`,
    book: `<path d="M100 226Q78 214 56 222V270Q78 262 100 274Q122 262 144 270V222Q122 214 100 226Z" fill="#fff" ${W3}/>` + S('M100 226V272M68 234L88 237M68 246L88 249M112 237L132 234M112 249L132 246', INK, 3),
    cup: `<path d="M76 222H122L117 272H81Z" fill="#fff" ${W3}/><path d="M121 232Q142 234 136 250Q130 260 119 256" fill="none" ${W3}/>` + S('M90 212Q84 204 91 196M106 212Q100 204 107 196', '#fff', 5),
    trophy: `<path d="M78 210H122Q122 246 100 250Q78 246 78 210Z" fill="#FFD84A" ${W3}/><path d="M78 218Q58 218 66 234Q72 242 82 238M122 218Q142 218 134 234Q128 242 118 238M100 250V264M82 276H118V264H82Z" fill="none" ${W3}/>`,
    shield: `<path d="M100 208L136 220Q136 262 100 282Q64 262 64 220Z" fill="#8DB2FF" ${W3}/>` + S('M84 244L96 256L118 232', '#fff', 8),
    flag: `<path d="M150 276V150" ${W3}/><path d="M150 152L206 168L150 188Z" fill="#F0483E" ${W3}/>`
  };
  const arm = { down: 'M62 212Q44 232 48 258', up: 'M62 214Q18 200 4 152', hold: 'M60 214Q48 244 78 250', hip: 'M62 212Q28 230 58 252', wave: 'M62 212Q44 232 48 258' };
  function body(p, pose) {
    const a = arm[pose] || arm.down, B = (o, w) => `<g ${o}>` + P('M64 194Q100 176 136 194L148 268Q150 290 124 290H76Q50 290 52 268Z', w || p.f) + L(76, 290, 20, 11, w || p.f) + L(124, 290, 20, 11, w || p.f) + '</g>', ar = (c, w) => S(a, c, w) + `<g transform="translate(200 0) scale(-1 1)">${S(pose === 'wave' ? arm.up : a, c, w)}</g>`;
    return { back: pose === 'up' || pose === 'wave' ? ar(INK, 27) + ar(p.f, 19) : '', torso: B(`stroke="${INK}" stroke-width="8" stroke-linejoin="round"`) + B('') + L(100, 244, 27, 34, p.s), front: pose === 'up' || pose === 'wave' ? '' : ar(INK, 26) + ar(p.f, 18) };
  }
  const mark = m => (m === 'worry' || m === 'sad' ? `<path d="M176 34Q194 60 180 68Q164 70 166 54Z" fill="#8DB2FF" ${W3}/>` : '') + (m === 'angry' ? S('M160 22L170 36L184 28M166 54L174 42L188 50', '#F0483E', 6) : '') + (m === 'sleepy' ? S('M160 30H178L160 50H178M184 6H196L184 20H196', INK, 5) : '') + (m === 'love' ? `<path d="M182 44C160 28 170 12 182 22C194 12 204 28 182 44Z" fill="#F0483E" ${W3}/>` : '');
  function toon(f, m = '', pose = 'down', prop = '') {
    if (f.guide) return guide(f, m, pose); mood = m; const h = DRAW[f.g[1]](f.pal), b = body(f.pal, prop && prop !== 'flag' ? 'hold' : pose); mood = '';
    return `<svg class="tn" viewBox="-14 -12 228 318" aria-hidden="true">${b.back}${b.torso}${f.g[1] === '사' ? S('M34 184Q12 150 48 142Q152 134 164 164Q170 190 100 188', INK, 32) : ''}<g stroke="${INK}" stroke-width="8" stroke-linejoin="round">${h}</g>${h}${prop === 'flag' ? PROP.flag : ''}${b.front}${prop && prop !== 'flag' ? PROP[prop] : ''}${mark(m)}</svg>`;
  }
  // 해설 콤비: 지피(호들갑)와 지기(침착)
  const GUIDE = { p: { guide: 'p', name: '지피', pal: { f: '#F0483E', s: '#FFE0DA', k: INK } }, g: { guide: 'g', name: '지기', pal: { f: '#2F6DF0', s: '#C9DAFF', k: INK } } };
  function guide(f, m, pose) {
    const p = f.pal, g = f.guide === 'g', up = pose === 'up' || pose === 'wave'; mood = m; const e = eyes({ ...p, f: '#x' }, 26, 104, 8, 1), a = up ? 'M36 120Q8 104 6 70' : 'M34 124Q10 136 18 160'; mood = '';
    return `<svg class="tn gd" viewBox="-10 -4 220 210" aria-hidden="true">${two(S(a, INK, 22) + S(a, p.f, 14) + `<ellipse cx="74" cy="186" rx="19" ry="11" fill="${p.f}" ${W3}/>`)}<circle cx="100" cy="108" r="76" fill="${p.f}" stroke="${INK}" stroke-width="5"/>${g ? '' : S('M100 32Q98 12 82 6M100 32Q104 14 120 10', INK, 7)}${two(L(52, 130, 13, 9, p.s))}${two(C(74, 104, g ? 22 : 17, '#fff'))}${e}${g && m !== 'cool' ? `<g fill="none" stroke="${INK}" stroke-width="5"><circle cx="74" cy="104" r="23"/><circle cx="126" cy="104" r="23"/><path d="M97 102H103"/></g>` : ''}${g ? S(m === 'happy' || m === 'love' ? 'M86 146Q100 156 114 146' : 'M88 148H112', INK, 5) : m === 'worry' || m === 'sad' ? S('M84 154Q100 140 116 154', INK, 6) : `<path d="M78 138Q100 146 122 138Q120 168 100 168Q80 168 78 138Z" fill="#fff" ${W3}/>`}${mark(m)}</svg>`;
  }
  return { of, svg, toon, GUIDE, PAL, NAME, COLOR, DRAW };
})();
