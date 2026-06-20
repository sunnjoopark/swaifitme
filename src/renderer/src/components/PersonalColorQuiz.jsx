import React, { useState } from 'react';

const QUESTIONS = [
  {
    id: 1,
    question: '나의 피부 톤은 어떤 느낌에 가깝나요?',
    options: [
      { text: '밝고 노란 기가 도는 투명하고 생기 있는 느낌', type: 'spring' },
      { text: '붉은 기가 감돌며 맑고 회색빛이 도는 차분한 느낌', type: 'summer' },
      { text: '노란 기가 깊고 건강하며 차분한 구릿빛 느낌', type: 'autumn' },
      { text: '노란 기가 거의 없고 창백하거나 붉은 기가 도는 선명한 느낌', type: 'winter' }
    ]
  },
  {
    id: 2,
    question: '나의 머리카락 색상과 눈동자 색상의 특징은?',
    options: [
      { text: '밝은 갈색 머리 + 반짝이는 맑은 브라운 눈동자', type: 'spring' },
      { text: '내추럴한 다크 브라운/소프트 블랙 머리 + 부드러운 그레이/블랙 눈동자', type: 'summer' },
      { text: '짙고 깊은 브라운 머리 + 깊이 있고 차분한 딥 브라운 눈동자', type: 'autumn' },
      { text: '선명하고 짙은 블랙 머리 + 대비가 강하고 눈동자가 아주 선명함', type: 'winter' }
    ]
  },
  {
    id: 3,
    question: '평소 나에게 더 잘 어울리는 립스틱 컬러와 액세서리 종류는?',
    options: [
      { text: '오렌지/코랄 립 + 반짝이는 옐로우 골드 액세서리', type: 'spring' },
      { text: '딸기우유/쿨 핑크 립 + 맑고 깨끗한 실버 액세서리', type: 'summer' },
      { text: '말린 장미(MLBB)/오렌지 브라운 립 + 앤티크 골드/브론즈 액세서리', type: 'autumn' },
      { text: '푸른빛이 도는 마젠타/체리 레드 립 + 세련된 백금/화이트 골드', type: 'winter' }
    ]
  },
  {
    id: 4,
    question: '강한 여름 햇볕에 노출되었을 때 내 피부의 반응은?',
    options: [
      { text: '금방 붉어졌다가 약간 그을리며 노랗게 탄다', type: 'spring' },
      { text: '많이 붉어지고 아프기만 할 뿐 거의 타지 않고 돌아온다', type: 'summer' },
      { text: '붉어지는 현상은 적고 서서히 어두운 구릿빛으로 깊게 탄다', type: 'autumn' },
      { text: '약간 붉어졌다가 금방 가라앉고 가벼운 그을음만 남는다', type: 'winter' }
    ]
  },
  {
    id: 5,
    question: '주변 사람들로부터 "옷 색깔 찰떡이네!"라는 칭찬을 받았던 의상은?',
    options: [
      { text: '산뜻하고 따뜻한 피치 베이지, 살구색, 파스텔 옐로우', type: 'spring' },
      { text: '시원하고 청량한 파스텔 블루, 라벤더, 차분한 오프화이트', type: 'summer' },
      { text: '클래식한 올리브 카키, 깊은 카멜 브라운, 머스타드', type: 'autumn' },
      { text: '도회적인 블랙/화이트 대비 룩, 선명한 로열 블루, 핫 핑크', type: 'winter' }
    ]
  }
];

const COLOR_DETAILS = {
  spring: {
    title: '봄 웜톤 (Spring Warm)',
    badge: '봄 웜',
    desc: '당신은 따뜻하고 생기발랄하며 밝은 활력이 가득한 "봄 웜톤"입니다! 밝고 선명한 웜톤 계열의 컬러가 가장 잘 어울립니다.',
    recommend: '피치, 베이지, 코랄, 밝은 옐로우, 아쿠아 블루',
    worst: '어두운 블랙, 블루 그레이, 차가운 마젠타',
    palette: ['#FCA5A5', '#FDE047', '#FDBA74', '#86EFAC', '#67E8F9'],
    styleTip: '산뜻하고 부드러운 소재와 아이보리나 크림 베이스의 따뜻한 컬러 매칭이 잘 어울립니다.'
  },
  summer: {
    title: '여름 쿨톤 (Summer Cool)',
    badge: '여름 쿨',
    desc: '당신은 청량하고 차분하며 지적인 매력이 감도는 "여름 쿨톤"입니다! 은은하고 회색빛이 도는 쿨 파스텔 톤이 찰떡입니다.',
    recommend: '스카이블루, 라벤더, 소프트 핑크, 그레이, 민트',
    worst: '짙은 브라운, 주황색, 탁한 황토색',
    palette: ['#F472B6', '#C084FC', '#93C5FD', '#A5F3FC', '#CBD5E1'],
    styleTip: '린넨이나 시폰처럼 가볍고 시원한 텍스처와 은은한 회색 계열의 톤온톤 매칭이 세련된 무드를 줍니다.'
  },
  autumn: {
    title: '가을 웜톤 (Autumn Warm)',
    badge: '가을 웜',
    desc: '당신은 그윽하고 성숙하며 고급스러운 깊이를 가진 "가을 웜톤"입니다! 차분하고 채도가 낮은 대지의 색상들이 우아함을 배가시킵니다.',
    recommend: '머스타드, 올리브 카키, 브라운, 버건디, 딥 베이지',
    worst: '찬 형광 파란색, 마젠타 핑크, 선명한 화이트',
    palette: ['#B45309', '#065F46', '#78350F', '#9A3412', '#78716C'],
    styleTip: '가죽, 코듀로이, 울 등 무게감 있는 스웨이드 텍스처와 카멜/카키 믹스매치를 강력히 추천합니다.'
  },
  winter: {
    title: '겨울 쿨톤 (Winter Cool)',
    badge: '겨울 쿨',
    desc: '당신은 도회적이고 강렬하며 개성이 뚜렷한 카리스마형 "겨울 쿨톤"입니다! 대비감이 큰 무채색이나 채도가 극도로 높은 비비드한 컬러가 매력을 극대화해 줍니다.',
    recommend: '퓨어 블랙/화이트, 네이비, 마젠타, 체리 레드, 로열 블루',
    worst: '노란 카라멜색, 황토색, 파스텔 오렌지',
    palette: ['#000000', '#FFFFFF', '#DB2777', '#4F46E5', '#1E3A8A'],
    styleTip: '실루엣이 딱 떨어지는 미니멀 수트 셋업이나, 무채색 베이스에 비비드한 원색으로 포인트를 주는 엣지 있는 연출이 베스트입니다.'
  }
};

export default function PersonalColorQuiz({ profile, onUpdateProfile }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const handleSelectOption = (type) => {
    const updatedAnswers = [...answers, type];
    setAnswers(updatedAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate final result
      const counts = updatedAnswers.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
      }, {});

      // Find the type with maximum frequency
      let bestType = 'spring';
      let maxCount = 0;
      Object.keys(counts).forEach((key) => {
        if (counts[key] > maxCount) {
          maxCount = counts[key];
          bestType = key;
        }
      });

      setResult(bestType);
      
      // Update profile
      const updatedProfile = { ...profile, personalColor: bestType };
      localStorage.setItem('user_profile', JSON.stringify(updatedProfile));
      if (onUpdateProfile) {
        onUpdateProfile(updatedProfile);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    const details = COLOR_DETAILS[result];
    return (
      <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{ fontSize: '48px' }}>🎨</span>
          <h2 style={{ fontSize: '28px', fontWeight: '800', margin: '16px 0 8px 0' }}>진단 완료: {details.title}</h2>
          <div style={{ display: 'inline-block', background: 'var(--primary-gradient)', padding: '6px 16px', borderRadius: '30px', fontWeight: '700', fontSize: '14px', marginBottom: '20px', boxShadow: 'var(--glow-shadow)' }}>
            {details.badge} 추천 스타일링
          </div>
          <p className="modal-desc" style={{ fontSize: '16px', color: 'var(--text-primary)' }}>{details.desc}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '20px' }}>
            <h4 style={{ fontWeight: '700', color: 'var(--accent-neon-green)', marginBottom: '8px' }}>👍 베스트 컬러</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{details.recommend}</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '20px' }}>
            <h4 style={{ fontWeight: '700', color: 'var(--danger-color)', marginBottom: '8px' }}>👎 워스트 컬러</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{details.worst}</p>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ fontWeight: '700', marginBottom: '12px' }}>🎨 추천 팔레트</h4>
          <div style={{ display: 'flex', gap: '12px' }}>
            {details.palette.map((color, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: '60px',
                  backgroundColor: color,
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'end',
                  justifyContent: 'center',
                  paddingBottom: '4px'
                }}
              >
                <span style={{ fontSize: '10px', color: color === '#FFFFFF' ? '#000000' : '#FFFFFF', fontWeight: '700', background: 'rgba(0,0,0,0.4)', padding: '2px 4px', borderRadius: '3px' }}>
                  {color}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.2)', borderRadius: '16px', padding: '20px', marginBottom: '30px' }}>
          <h4 style={{ fontWeight: '700', color: '#a78bfa', marginBottom: '8px' }}>💡 스타일링 제안</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{details.styleTip}</p>
        </div>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={resetQuiz}>재검사하기</button>
        </div>
      </div>
    );
  }

  const currentQ = QUESTIONS[currentStep];
  const progressPercent = ((currentStep) / QUESTIONS.length) * 100;

  return (
    <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ fontWeight: '800', fontSize: '20px' }}>🎨 퍼스널 컬러 자가진단</h3>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>
          {currentStep + 1} / {QUESTIONS.length} 문항
        </span>
      </div>

      <div className="quiz-progress-bar">
        <div className="quiz-progress-fill" style={{ width: `${progressPercent || 5}%` }}></div>
      </div>

      <div className="quiz-question">
        {currentQ.question}
      </div>

      <div className="quiz-options-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {currentQ.options.map((option, idx) => (
          <div
            key={idx}
            className="quiz-option"
            onClick={() => handleSelectOption(option.type)}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'var(--color-pure-white)', border: '1px solid var(--color-dove)', borderRadius: '12px', cursor: 'pointer' }}
          >
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid var(--color-dove)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '12px', fontWeight: 'bold', color: 'var(--color-graphite)' }}>
              {idx + 1}
            </div>
            <span style={{ fontSize: '15px', color: 'var(--color-ink)' }}>{option.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
