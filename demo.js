const domainSamples = {
  standard: {
    title: 'APG 점수 100 / 100',
    detail: '이 예시에서는 감점 항목이 확인되지 않았습니다.',
    tone: 'success',
  },
  review: {
    title: 'APG 점수 75 / 100',
    detail: 'HTTPS를 사용하지 않고, 도메인에 로그인 관련 단어(login)가 포함되어 감점됐습니다.',
    tone: 'review',
  },
};

const attendanceSamples = {
  inside: {
    title: '출석 확인 완료',
    detail: '강의실 비콘의 모의 신호를 감지했습니다.',
    tone: 'success',
  },
  outside: {
    title: '출석 확인 보류',
    detail: '모의 비콘 신호가 감지되지 않았습니다. 강의실 안에서 다시 확인하세요.',
    tone: 'review',
  },
  'bluetooth-off': {
    title: '블루투스가 꺼져 있습니다',
    detail: '앱에서는 블루투스를 켠 뒤 다시 출석을 확인할 수 있습니다.',
    tone: 'review',
  },
};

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

attendanceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const location = new FormData(attendanceForm).get('location');
  showResult(attendanceResult, attendanceSamples[location]);
});

attendanceForm.addEventListener('change', () => {
  showResult(attendanceResult, {
    title: '확인 대기',
    detail: '선택한 위치에서 출석을 확인하세요.',
  });
});
