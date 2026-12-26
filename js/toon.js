/* 만화: 풀이 자료(A)를 짧은 대본으로 바꾸고, 대본을 만화 칸이나 짧은 소설로 그린다. */
const Toon = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), J = (w, a, b) => Report.J(w, a, b);
  const BG = { m: '#A6E7C6', h: '#FFB9AC', t: '#FFE27F', k: '#C8C3F2', s: '#8DB2FF', w: '#F4F1FF' };
  // 가장 강한 기질 다섯 가지: 비겁, 식상, 재성, 관성, 인성
  const TYPE = [['마이웨이 대장', '내가 할게. 비켜 봐!', '지는 건 못 참아…', '한 번쯤 져 주기'], ['아이디어 폭죽', '재밌는 거 생각났어!', '시작은 열 개, 끝은 한 개…', '오늘은 하나만 끝내기'], ['현실 감각 만렙', '그래서 얼마인데?', '쉬는 법을 까먹었어…', '쉬는 시간도 일정에 넣기'], ['약속의 수호자', '5분 전 도착 완료!', '또 나 혼자 다 떠안았네…', '힘들면 바로 말하기'], ['생각 부자', '잠깐, 생각 좀 하고.', '생각만 벌써 사흘째…', '10분 안에 일단 시작']];
  const MONEY = [['오늘 밥은 내가 쏜다!', '의리로 나가는 돈', '돈거래와 보증은 웃으며 거절'], ['이건 사야 해. 귀여우니까!', '기분으로 쓰는 돈', '사고 싶은 건 하루 재우기'], ['이것도 벌고, 저것도 벌고!', '벌여 놓은 일에 묶인 돈', '하나 정리하고 하나 시작'], ['내 체면이 있지, 이 정도는!', '체면으로 쓰는 돈', '선물비, 경조사비 한도 정하기'], ['이 구독… 내가 언제 했지?', '잊고 있던 구독료', '안 쓰는 구독 하나 해지']];
  const LOVE = [['좋으면 좋다고 말해!', '밀당 없는 직진형', '상대 속도도 한번 보기'], ['웃기면 반은 성공이지!', '드립으로 꼬시는 형', '진심은 농담 없이 말하기'], ['맛집은 내가 다 찾아 놨어!', '행동으로 챙기는 형', '선물 말고 말로도 표현'], ['나는 진지해. 천천히 갈래.', '믿음직한 정주행형', '연락 규칙은 조금 느슨하게'], ['읽씹 아니야. 답장 고민 중…', '생각이 많은 신중형', '답장은 짧게, 대신 빨리']];
  const PAIR = [['내 말이 맞다니까?', '가끔은 “그 말도 맞네”'], ['에이, 농담이었는데…', '농담 뒤엔 다정한 말 한마디'], ['분리수거는 했어?', '용건 말고 안부 먼저'], ['난 괜찮아. (안 괜찮음)', '서운하면 그날 말하기'], ['말 안 해도 알지?', '말해야 압니다. 꼭!']];
  const FRIEND = [['내가 앞장설게!', '한 번은 친구 의견 따라가기'], ['얘들아, 이거 들어 봐!', '친구 비밀은 꼭 지키기'], ['같이 하면 금방이지!', '바빠도 안부 한 줄 보내기'], ['약속 시간은 지켜야지.', '서운한 건 그날 말하기'], ['먼저 말 걸까… 말까…', '오늘 먼저 “안녕!” 하기']];
  const WORK = [['제가 맡을게요. 전부요!', '일을 나누는 것도 실력'], ['아이디어 하나 던져도 돼요?', '끝낸 일 하나가 열 아이디어보다 낫다'], ['그래서 마감이 언제죠?', '속도만큼 동료 표정도 보기'], ['매뉴얼대로 하겠습니다!', '벅차면 마감 전에 말하기'], ['자료부터 읽고 말할게요.', '80점일 때 한 번 보여 주기']];
  const STUDY = [['이번엔 내가 이긴다!', '어제의 나와 겨루기'], ['필기는 예쁜데… 뭐였지?', '배운 걸 말로 설명해 보기'], ['기출부터 풀자!', '맞힌 이유도 적어 보기'], ['계획표 완성! …끝?', '계획은 줄이고 바로 시작'], ['이해될 때까지 본다.', '모르면 표시하고 넘어가기']];
  const JOB = [['교육', '출판', '디자인'], ['IT', '영상', '광고'], ['부동산', '컨설팅', '행정'], ['금융', '정밀 기술', '법률'], ['무역', '데이터', '여행']];
  const YEAR = { '매우 좋음': ['올해 주인공은 나야!', 'star', '빵빠레!', '미뤄 둔 도전, 지금 시작'], '좋음': ['오, 바람이 등 뒤에서 분다!', 'happy', '휘잉!', '기회가 오면 한 발 앞으로'], '보통': ['무난하게 가 볼까?', '', '두근', '하던 일을 꾸준히'], '주의': ['잠깐, 속도 좀 줄이자.', 'worry', '삐빅!', '큰 결정은 두 번 확인'], '신중': ['올해는 방어전이다!', 'worry', '철벽!', '벌이기보다 지키고 정리하기'] };
  const DAY = [['오늘은 이불 속이 명당.', 'sleepy', 'cup'], ['말은 반만, 지갑은 닫기!', 'worry', 'shield'], ['평소대로가 최고야.', '', ''], ['미뤄 둔 일, 오늘이야!', 'happy', 'flag'], ['오늘은 내가 주인공!', 'star', 'trophy']];
  const BAND = [[80, '환상의 짝꿍', 'star'], [65, '꽤 잘 맞는 사이', 'happy'], [50, '맞춰 가는 재미가 있는 사이', ''], [0, '다름을 배우는 사이', 'worry']];
  const MM = { '매우 좋음': 'star', '좋음': 'happy', '보통': '', '주의': 'worry', '신중': 'sad' };
  const LAB = { '자립·추진력': '추진력', '표현·창의력': '표현력', '현실·실행력': '실행력', '책임·규율': '책임감', '학습·사고력': '생각력' };
  const SIX = { 자: '축', 축: '자', 인: '해', 해: '인', 묘: '술', 술: '묘', 진: '유', 유: '진', 사: '신', 신: '사', 오: '미', 미: '오' }, TRI = ['신자진', '해묘미', '인오술', '사유축'], STEM = '갑병무경임';
  const age = a => a.now.age, group = a => age(a) < 19 ? 'kid' : age(a) >= 60 ? 'old' : 'adult', mk = (el, br) => ({ g: STEM[el] + br, pal: Face.PAL['목화토금수'[el]], name: Face.COLOR['목화토금수'[el]] + ' ' + Face.NAME[br], animal: Face.NAME[br] });
  /* 대본 조각. c: 등장인물 [누구, 표정, 동작, 소품], s: 대사 [누구, 말], x: 그림 자료, xt: 자료를 글로 쓴 것 */
  const p = (bg, o) => ({ bg: BG[bg] || bg, c: [], s: [], ...o });
  const years = (a, k, bg, t) => { const Y = a.pick(k).filter(y => y >= a.year).slice(0, 3); return Y.length ? [p(bg, { fx: 'ray', cap: t, x: `<div class="big3">${Y.map(y => `<b>${y}</b>`).join('')}</div>`, xt: `달력에 동그라미가 쳐졌다. ${Y.join(', ')}년.`, c: [['h', 'star', 'up'], ['p', 'happy', 'up']], s: [['p', '이때를 노려!']] })] : []; };
  const nowL = (a, k) => ({ 1: ['올해는 지키는 해.', 'worry'], 2: ['올해는 천천히 가는 해.', 'worry'], 3: ['올해는 평소대로!', ''], 4: ['올해, 꽤 괜찮은데?', 'happy'], 5: ['올해가 기회야!', 'star'] })[a.now.s[k]] || ['올해는 평소대로!', ''];
  const EP = {
    me(a) {
      const f = Face.of(a.q), n = Nature.nature(a), T = TYPE[n.top], h = a.q.name, d = a.c.ps[2], z = Face.NAME[a.c.ps[0][1]];
      return { t: '나, 누구?', panels: [
        p(f.pal.bg, { fx: 'ray', cap: '어느 날, 내 캐릭터가 도착했다.', sfx: '두둥!', c: [['h', 'star', 'up']], s: [['h', `나? ${f.name}!`]] }),
        p('w', { half: 1, c: [['g']], s: [['g', `왜 하필 ${f.animal}인가요?`]] }), p('t', { half: 1, c: [['p', 'happy', 'up']], s: [['p', `태어난 날이 ${d}일이니까! 띠는 ${z}띠고.`]] }),
        p('s', { cap: '겉으로 보이는 나', c: [['h', 'cool', 'hip']], s: [['h', T[1]]] }),
        p('k', { fx: 'dot', cap: '하지만 속마음은…', c: [['h', 'worry'], ['g']], s: [['h', T[2]], ['g', '다 보입니다.']] }),
        p('w', { cap: '능력치 공개', x: `<div class="stat">${n.bars.map(([k, v]) => `<span>${LAB[k] || k}</span><i style="--v:${v}%"></i>`).join('')}</div>`, xt: `능력치 표가 펼쳐졌다. 1위는 ${LAB[n.bars[0][0]]}, 꼴찌는 ${LAB[n.bars[4][0]]}.`, c: [['p', 'star', 'up'], ['g']], s: [['p', `${LAB[n.bars[0][0]]} 뭐야, 대박!`], ['g', `${J(LAB[n.bars[4][0]], '은', '는')} 채우면 됩니다.`]] }),
        p('h', { cap: '오늘의 미션', c: [['h', 'happy', 'down', 'flag']], s: [['p', T[3] + '!'], ['h', '접수 완료!']] })],
        sum: [`나는 ${f.name}, ${T[0]}`, `무기는 ${LAB[n.bars[0][0]]}, 숙제는 ${LAB[n.bars[4][0]]}`, `미션: ${T[3]}`], more: 'nature' };
    },
    money(a) {
      const n = Nature.nature(a).top, T = MONEY[n], k = group(a) === 'kid', L = nowL(a, 'm'), w = k ? '용돈' : group(a) === 'old' ? '돈' : '월급';
      return { t: k ? '용돈은 어디로' : group(a) === 'old' ? '돈은 어디로' : '월급은 어디로', panels: [
        p('t', { fx: 'ray', cap: k ? '용돈 받은 날' : group(a) === 'old' ? '통장에 돈이 들어온 날' : '월급날 저녁', sfx: '짤랑!', c: [['h', 'star', 'hold', 'coin']], s: [['h', `${w}이다!`]] }),
        p('m', { half: 1, c: [['h', 'happy', 'up']], s: [['h', T[0]]] }), p('s', { half: 1, cap: '사흘 뒤', c: [['h', 'shock']], s: [['h', '어디 갔어?!']] }),
        p('k', { fx: 'dot', cap: '사건 현장', c: [['g', 'cool'], ['p', 'worry']], s: [['g', `범인은 ‘${T[1]}’입니다.`], ['p', '알고 보니 가까운 사이…']] }),
        ...(k ? [] : [p('w', { cap: `${a.year}년 돈의 표정`, x: stars(a.now.s.m), xt: `별이 ${a.now.s.m}개 떠올랐다.`, c: [['h', L[1], L[1] === 'worry' ? 'hold' : 'hip', L[1] === 'worry' ? 'shield' : '']], s: [['p', L[0]]] }), ...years(a, 'm', 't', '돈이 웃는 해')]),
        p('h', { cap: '사건 해결', c: [['h', 'cool', 'hip'], ['g', 'happy']], s: [['g', T[2] + '.'], ['h', '좋아, 이제 안 새!']] })],
        sum: [`새는 곳: ${T[1]}`, `막는 법: ${T[2]}`, ...(k ? [] : [`${a.year}년 재물운 별 ${a.now.s.m}개`])], more: k ? 'nature' : 'topics:m', note: k ? '' : '재미로 보는 사주입니다. 투자와 대출은 실제 정보로 결정하세요.' };
    },
    love(a) {
      const n = Nature.nature(a).top, k = group(a) === 'kid', b = a.c.ps[2][1];
      if (k) { const T = FRIEND[n]; return { t: '친구가 뭐길래', panels: [
        p('m', { cap: '쉬는 시간', c: [['h', 'happy', 'wave']], s: [['h', T[0]]] }), p('t', { half: 1, c: [['p', 'happy', 'up']], s: [['p', '이게 네 매력!']] }), p('s', { half: 1, c: [['g']], s: [['g', '팁도 하나 있습니다.']] }),
        p('h', { fx: 'ray', cap: '우정 레벨 업', sfx: '짠!', c: [['h', 'star', 'up'], ['g', 'happy']], s: [['g', T[1] + '.'], ['h', '해 볼게!']] })], sum: [`친구 앞의 나: “${T[0]}”`, `레벨 업: ${T[1]}`], more: 'ask', note: '괴롭힘은 혼자 참지 마세요. 청소년상담 1388' }; }
      if (a.q.marital === 'married') { const T = PAIR[n], L = nowL(a, 'w'); return { t: '우리 집 이야기', panels: [
        p('t', { cap: '평범한 저녁 식탁', c: [['h', 'happy', 'hold', 'cup']], s: [['h', '오늘 어땠어?']] }), p('h', { cap: '3분 뒤', sfx: '찌릿', c: [['h', n === 3 ? 'sad' : 'angry', 'hip']], s: [['h', T[0]]] }),
        p('k', { fx: 'dot', cap: '긴급 처방', c: [['g'], ['p', 'worry']], s: [['p', '어떡해, 어떡해!'], ['g', T[1] + (/[.!]$/.test(T[1]) ? '' : '.')]] }),
        p('w', { cap: `${a.year}년 우리 집 날씨`, x: stars(a.now.s.w), xt: `별이 ${a.now.s.w}개 떠올랐다.`, c: [['h', L[1]]], s: [['p', L[0]]] }), ...years(a, 'w', 'm', '사이가 더 좋아지는 해'),
        p('h', { fx: 'ray', cap: '그날 밤', c: [['h', 'love', 'hold', 'heart']], s: [['h', '…고마워. 진짜로.']] })], sum: [`내 말버릇: “${T[0]}”`, `처방: ${T[1]}`, `${a.year}년 별 ${a.now.s.w}개`], more: 'topics:w' }; }
      const T = LOVE[n], o = mk(a.c.ys.yong, SIX[b]), tri = TRI.find(x => x.includes(b)).replace(b, '').split('').map(x => Face.NAME[x]), L = nowL(a, 'r');
      return { t: '심쿵 주의보', o, panels: [
        p('h', { cap: '알림이 울렸다', sfx: '띠링!', c: [['h', 'shock', 'hold', 'phone']], s: [['h', '어? 누구지?']] }),
        p('t', { cap: `나는 ${T[1]}`, c: [['h', n === 4 ? 'worry' : 'cool', 'hip']], s: [['h', T[0]]] }), p('m', { half: 1, c: [['p', 'love', 'up']], s: [['p', '꺄, 귀여워!']] }), p('s', { half: 1, c: [['g']], s: [['g', T[2] + '.']] }),
        p('k', { fx: 'ray', cap: '케미 좋은 동물은?', sfx: '심쿵!', c: [['h', 'love', 'down'], ['o', 'happy', 'wave']], s: [['o', `안녕? 난 ${J(o.animal, '이야', '야')}!`], ['p', `${J(tri[0], '과', '와')} ${tri[1]}도 잘 맞아!`]] }),
        p('w', { cap: `${a.year}년 설렘 지수`, x: stars(a.now.s.r), xt: `별이 ${a.now.s.r}개 떠올랐다.`, c: [['h', L[1]]], s: [['p', L[0]]] }), ...years(a, 'r', 'h', '인연이 들어오는 해')],
        sum: [`연애할 때 나는 ${T[1]}`, `케미 동물: ${o.animal}, ${tri.join(', ')}`, `연애 팁: ${T[2]}`], more: 'topics:r', note: '일지의 합(合)으로 본 재미 요소입니다. 동물 하나로 인연이 정해지지는 않아요.' };
    },
    work(a) {
      const n = Nature.nature(a).top, g = group(a), jobs = JOB[a.c.ys.yong], chip = `<div class="chips">${jobs.map(x => `<b>${x}</b>`).join('')}</div>`;
      if (g === 'kid') { const T = STUDY[n]; return { t: '시험 D-7', panels: [
        p('s', { cap: '시험 일주일 전', sfx: '헉!', c: [['h', 'shock', 'hold', 'book']], s: [['h', '벌써 일주일 남았어?!']] }), p('t', { cap: '일단 책상에 앉았다', c: [['h', 'cool', 'hold', 'book']], s: [['h', T[0]]] }),
        p('w', { cap: '어울리는 분야', x: chip, xt: `${jobs.join(', ')}. 세 단어가 반짝였다.`, c: [['p', 'star', 'up'], ['g', 'happy']], s: [['p', '꿈 후보 등장!'], ['g', '바뀌어도 괜찮습니다.']] }),
        p('h', { fx: 'ray', cap: '합격 비법', c: [['g'], ['h', 'star', 'up']], s: [['g', T[1] + '.'], ['h', '오케이!']] })], sum: [`공부할 때 나: “${T[0]}”`, `비법: ${T[1]}`, `관심 분야: ${jobs.join(', ')}`], more: 'career' }; }
      if (g === 'old') return { t: '알람 없는 아침', panels: [
        p('t', { cap: '알람이 울리지 않는 아침', c: [['h', 'happy', 'hold', 'cup']], s: [['h', '오늘은 뭘 해 볼까?']] }), p('m', { cap: '나와 어울리는 분야', x: chip, xt: `${jobs.join(', ')}. 세 단어가 떠올랐다.`, c: [['p', 'star', 'up'], ['g', 'happy']], s: [['p', '경력은 안 사라져!'], ['g', '작게 시작하면 됩니다.']] }),
        p('s', { half: 1, c: [['h', 'worry']], s: [['h', '너무 늦지 않았나?']] }), p('h', { half: 1, c: [['p', 'happy', 'up']], s: [['p', '오늘이 제일 빨라!']] }),
        p('k', { fx: 'ray', cap: '첫걸음', sfx: '척!', c: [['h', 'star', 'down', 'flag']], s: [['h', '좋아, 하나만 해 보자!']] })], sum: ['경력은 사라지지 않는다', `어울리는 분야: ${jobs.join(', ')}`, '작게, 하나만 시작'], more: 'career' };
      const T = WORK[n], L = nowL(a, 'o');
      return { t: '월요일의 전사', panels: [
        p('s', { cap: '월요일, 오전 9시', c: [['h', 'sleepy', 'hold', 'cup']], s: [['h', '월요일… 누가 만들었어…']] }), p('t', { fx: 'ray', cap: '하지만 일을 시작하면', sfx: '번쩍!', c: [['h', 'cool', 'hold', 'laptop']], s: [['h', T[0]]] }),
        p('w', { cap: '어울리는 무대', x: chip, xt: `${jobs.join(', ')}. 세 개의 문이 열렸다.`, c: [['p', 'star', 'up'], ['g', 'happy']], s: [['p', '여기서 빛나!'], ['g', '꼭 여기만은 아닙니다.']] }),
        p('k', { cap: `${a.year}년 일의 표정`, x: stars(a.now.s.o), xt: `별이 ${a.now.s.o}개 떠올랐다.`, c: [['h', L[1]]], s: [['p', L[0]]] }), ...years(a, 'o', 't', '일운이 트이는 해'),
        p('h', { cap: '퇴근 전', c: [['g'], ['h', 'happy', 'up']], s: [['g', T[1] + '.'], ['h', '칼퇴한다!']] })], sum: [`일할 때 나: “${T[0]}”`, `어울리는 분야: ${jobs.join(', ')}`, `생존 팁: ${T[1]}`], more: 'career' };
    },
    year(a) {
      const Y = YEAR[a.now.grade] || YEAR['보통'], M = a.months, S = [...M].sort((x, y) => y.v - x.v), mo = m => parseInt(m.range, 10) + '월', f = Face.of(a.q);
      return { t: `${a.year} 예고편`, panels: [
        p(f.pal.bg, { fx: 'ray', cap: `${a.year}년이 문을 열었다.`, sfx: Y[2], c: [['h', Y[1], Y[1] === 'worry' ? 'hold' : 'up', Y[1] === 'worry' ? 'shield' : '']], s: [['h', Y[0]]] }),
        p('w', { cap: '열두 달 표정 미리 보기', x: `<div class="cal">${M.map(m => `<span>${Face.svg(f, '', MM[m.grade] || '')}${mo(m)}</span>`).join('')}</div>`, xt: `열두 달이 차례로 지나갔다. 가장 환한 얼굴은 ${mo(S[0])}, 가장 울상인 얼굴은 ${mo(S[11])}이었다.` }),
        p('m', { half: 1, cap: mo(S[0]), c: [['h', 'star', 'up']], s: [['h', '지금이야!']] }), p('s', { half: 1, cap: mo(S[11]), c: [['h', 'sleepy', 'hold', 'cup']], s: [['h', '쉬어 가자.']] }),
        p('t', { cap: '올해의 작전', c: [['g', 'cool'], ['p', 'happy', 'up']], s: [['g', Y[3] + '.'], ['p', '작전 개시!']] })],
        sum: [`${a.year}년 점수 ${a.now.score}점(${a.now.grade})`, `최고의 달 ${mo(S[0])}, 쉬어 갈 달 ${mo(S[11])}`, `작전: ${Y[3]}`], more: 'year' };
    }
  };
  function stars(n) { return `<div class="str">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" fill="${i <= n ? '#FFD84A' : '#fff'}" stroke="#17203D" stroke-width="1.6" stroke-linejoin="round"/></svg>`).join('')}</div>`; }
  const ID = ['me', 'money', 'love', 'work', 'year'], ep = (id, a) => ({ id, ...EP[id](a) });
  // 다섯 화의 첫 표정(목록 그림)
  const COVER = { me: ['cool', 'hip', ''], money: ['star', 'hold', 'coin'], love: ['love', 'hold', 'heart'], work: ['sleepy', 'hold', 'cup'], year: ['happy', 'down', 'flag'] };
  const cast = (h, o) => w => w === 'h' ? h : w === 'o' ? o : Face.GUIDE[w];
  function draw(E, h, o) {
    const who = cast(h, E.o || o);
    return `<div class="toon">${E.panels.map(P => { const ix = w => P.c.findIndex(c => c[0] === w), n = P.c.length;
      return `<figure class="pn${P.half ? ' half' : ''}${P.fx ? ' ' + P.fx : ''}" style="--b:${P.bg}">${P.cap ? `<figcaption>${esc(P.cap)}</figcaption>` : ''}${P.sfx ? `<b class="sfx" aria-hidden="true">${esc(P.sfx)}</b>` : ''}${P.x || ''}${P.s.map(([w, t], i) => { const at = ix(w), side = n > 1 ? (at < 0 ? 'c' : at ? 'r' : 'l') : at < 0 ? 'r off' : 'c'; return `<p class="bb ${side}${w === 'h' && P.fx === 'ray' ? ' yell' : ''}"><span class="vh">${esc(who(w).name)}: </span>${esc(t)}</p>`; }).join('')}${n ? `<div class="st n${n}">${P.c.map(c => Face.toon(who(c[0]), c[1] || '', c[2] || 'down', c[3] || '')).join('')}</div>` : ''}</figure>`; }).join('')}</div>`;
  }
  // 같은 대본을 짧은 소설로
  const SAY = { '': ['말했다', '고개를 끄덕였다', '조용히 덧붙였다'], happy: ['활짝 웃었다', '신나서 말했다'], star: ['눈을 반짝였다', '펄쩍 뛰었다'], love: ['볼을 붉혔다', '심장을 부여잡았다'], shock: ['화들짝 놀랐다'], sad: ['고개를 떨궜다'], worry: ['식은땀을 흘렸다', '작게 중얼거렸다'], angry: ['콧김을 뿜었다'], sleepy: ['하품을 했다'], cool: ['선글라스를 고쳐 썼다', '씩 웃었다'] };
  function novel(E, h, o) {
    const who = cast(h, E.o || o), used = {};
    return `<div class="nov">${E.panels.map(P => (P.cap ? `<p class="cp">${esc(P.cap)}${/[.?!…]$/.test(P.cap) ? '' : '.'}${P.sfx ? ` <i>${esc(P.sfx)}</i>` : ''}</p>` : '') + (P.xt ? `<p>${esc(P.xt)}</p>` : '') + P.s.map(([w, t]) => { const c = P.c.find(x => x[0] === w), m = (c && c[1]) || (w === 'p' ? 'happy' : ''), L = SAY[m], i = used[m] = (used[m] ?? -1) + 1; return `<p>“${esc(t)}”<br>${esc(J(who(w).name, '은', '는'))} ${L[i % L.length]}.</p>`; }).join('')).join('')}</div>`;
  }
  function match(a, b, r, type) { // 둘이 만나는 만화
    const [, t, m] = BAND.find(x => r.score >= x[0]), h = Face.of(a.q), o = Face.of(b.q), lo = type === 'love' && m === 'star' ? 'love' : m;
    return { t: '너와 나의 케미', o, panels: [
      p('t', { cap: '두 캐릭터가 마주쳤다.', sfx: r.score >= 65 ? '반짝!' : '찌릿!', c: [['h', '', 'wave'], ['o', '', 'wave']], s: [['h', `안녕, 난 ${h.name}.`], ['o', `난 ${o.name}!`]] }),
      p('h', { fx: 'ray', cap: '케미 점수는…', x: `<div class="scb"><b>${r.score}</b><span>${t}</span></div>`, xt: `숫자가 떠올랐다. ${r.score}점. ${t}.`, c: [['h', lo, r.score >= 65 ? 'up' : 'down'], ['o', lo, r.score >= 65 ? 'up' : 'down']] }),
      p('s', { cap: '둘을 위한 한마디', c: [['g'], ['p', 'happy', 'up']], s: [['g', r.tip], ['p', '점수보다 대화!']] })] };
  }
  const ask = (h, q, t, mood) => ({ panels: [p(h.pal.bg, { c: [['h', mood || 'worry']], s: [['h', q]] }), p('w', { fx: 'dot', c: [['g', 'happy']], s: [['g', t]] })] });
  return { ep, ID, COVER, EP, TYPE, DAY, draw, novel, match, ask, p, stars, BG, group };
})();
