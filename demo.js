// 체험 문구와 결과를 바꿀 때는 이 두 데이터 묶음만 수정하면 됩니다.
// 실제 주소 조회나 실제 비콘 연결은 하지 않습니다.
const domainSamples = {
  standard: {
    title: 'URL 신뢰도 100 / 100',
    detail: '이 예시에서는 감점 항목이 확인되지 않았습니다.',
    tone: 'success',
  },
  review: {
    title: 'URL 신뢰도 75 / 100 · 경고 조건',
    detail: 'HTTPS를 사용하지 않고, 도메인에 로그인 관련 단어(login)가 포함되어 감점됐습니다.',
    tone: 'review',
  },
  lookalike: {
    title: 'URL 신뢰도 90 / 100 · 로컬 경고 없음',
    detail: '원본 코드의 공식 도메인 목록에 이 브랜드가 없어 철자 추가를 감점하지 못합니다. www를 짧은 호스트명으로 처리해 10점만 감점합니다. 실제 피싱 여부는 판정하지 않았습니다.',
    tone: 'review',
  },
};

const attendanceSamples = {
  inside: {
    title: '출석 확인 완료',
    detail: '강의실 비콘의 모의 신호를 감지했습니다.',
    tone: 'success',
    caption: 'BLE 신호 감지',
    phone: '출석 완료',
  },
  outside: {
    title: '출석 확인 보류',
    detail: '모의 비콘 신호가 감지되지 않았습니다. 강의실 안에서 다시 확인하세요.',
    tone: 'review',
    caption: '신호 미감지',
    phone: '비콘 미감지',
  },
  'bluetooth-off': {
    title: '블루투스가 꺼져 있습니다',
    detail: '앱에서는 블루투스를 켠 뒤 다시 출석을 확인할 수 있습니다.',
    tone: 'review',
    caption: '스캔 중지',
    phone: '블루투스 꺼짐',
  },
};

function syncProjectView() {
  const hash = location.hash;
  let view = 'home';
  if (hash.startsWith('#apg')) view = 'apg';
  if (hash.startsWith('#du-pass')) view = 'du-pass';
  if (hash.startsWith('#vestia')) view = 'vestia';
  document.documentElement.dataset.view = view;
  for (const link of document.querySelectorAll('[data-project-link]')) {
    if (link.dataset.projectLink === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const target = hash && hash !== '#main' ? document.getElementById(hash.slice(1)) : null;
  requestAnimationFrame(() => {
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  });
}

window.addEventListener('hashchange', syncProjectView);
syncProjectView();

function showResult(region, { title, detail, tone = 'waiting' }) {
  region.dataset.tone = tone;
  region.querySelector('strong').textContent = title;
  region.querySelector('p').textContent = detail;
}

const domainForm = document.querySelector('#domain-form');
const domainSample = document.querySelector('#domain-sample');
const threatMatch = document.querySelector('#threat-match');
const domainResult = document.querySelector('#domain-result');

domainForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const sample = domainSamples[domainSample.value];
  if (threatMatch.checked) {
    showResult(domainResult, {
      title: '경고 표시 · 외부 위협 일치',
      detail: `${sample.title}. 모의 외부 조회에서 위협이 일치해 로컬 점수와 별개로 경고를 표시했습니다.`,
      tone: 'review',
    });
    return;
  }
  showResult(domainResult, sample);
});

domainForm.addEventListener('change', () => {
  showResult(domainResult, {
    title: '검사 대기',
    detail: '선택한 예시 도메인으로 검사를 실행하세요.',
  });
});

const attendanceForm = document.querySelector('#attendance-form');
const attendanceResult = document.querySelector('#attendance-result');
const beaconVisual = document.querySelector('#ble-visual');
const beaconCaption = document.querySelector('#ble-caption');
const phoneStatus = document.querySelector('#phone-status');

function showBeaconState(state, caption, phone) {
  beaconVisual.dataset.state = state;
  beaconCaption.textContent = caption;
  phoneStatus.textContent = phone;
}

attendanceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const selectedState = new FormData(attendanceForm).get('location');
  const sample = attendanceSamples[selectedState];
  showResult(attendanceResult, sample);
  showBeaconState(selectedState, sample.caption, sample.phone);
});

attendanceForm.addEventListener('change', () => {
  showBeaconState('waiting', 'BLE 신호 대기', '출석 대기');
  showResult(attendanceResult, {
    title: '확인 대기',
    detail: '선택한 위치에서 출석을 확인하세요.',
  });
});
