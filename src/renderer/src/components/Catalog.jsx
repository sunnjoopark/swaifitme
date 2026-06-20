import React, { useState } from 'react';

const CLOTHES_CATALOG = [
  {
    id: 1,
    name: '오버핏 시그니처 후디',
    brand: 'LMC',
    price: 79000,
    type: 'hoodie',
    color: '#6366f1',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&auto=format&fit=crop',
    link: 'https://layerstore.kr/',
    gender: 'unisex',
    style: 'street',
    personalColor: 'winter',
    bodyShape: 'H형 (직사각형형)',
    desc: '탄탄하고 무거운 중량감의 프렌치 테리 원단으로 제작된 후디입니다. 스트릿한 벌룬 실루엣이 장점입니다.'
  },
  {
    id: 2,
    name: '미니멀 싱글 크롭 블레이저',
    brand: '아더에러',
    price: 249000,
    type: 'jacket',
    color: '#475569',
    imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop',
    link: 'https://adererror.com/',
    gender: 'unisex',
    style: 'minimal',
    personalColor: 'summer',
    bodyShape: '역삼각형형',
    desc: '간결하고 미니멀한 라인의 숏 재킷입니다. 어깨 볼륨감과 크롭한 기장감으로 모던하게 착용 가능합니다.'
  },
  {
    id: 3,
    name: '워시드 데님 오버 셔츠',
    brand: '커버낫',
    price: 69000,
    type: 'shirt',
    color: '#3b82f6',
    imageUrl: 'https://images.unsplash.com/photo-1604644401890-0bd678c83788?q=80&w=400&auto=format&fit=crop',
    link: 'https://covernat.net/',
    gender: 'unisex',
    style: 'casual',
    personalColor: 'summer',
    bodyShape: 'H형 (직사각형형)',
    desc: '자연스러운 중청 워싱이 들어간 데님 셔츠입니다. 아우터처럼 가볍게 걸치기 좋습니다.'
  },
  {
    id: 4,
    name: '클래식 캐시미어 더블 코트',
    brand: '무신사 스탠다드',
    price: 189000,
    type: 'coat',
    color: '#78350F',
    imageUrl: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.musinsa.com/brands/musinsastandard',
    gender: 'male',
    style: 'dandy',
    personalColor: 'autumn',
    bodyShape: '역삼각형형',
    desc: '부드러운 천연 캐시미어가 혼방된 더블 롱코트입니다. 단정한 실루엣이 매력적입니다.'
  },
  {
    id: 5,
    name: '플라워 자수 가디건',
    brand: 'Mardi Mercredi',
    price: 118000,
    type: 'knitwear',
    color: '#ec729c',
    imageUrl: 'https://images.unsplash.com/photo-1434389678232-040798b67113?q=80&w=400&auto=format&fit=crop',
    link: 'https://mardimercredi.com/',
    gender: 'female',
    style: 'lovely',
    personalColor: 'spring',
    bodyShape: '모래시계형',
    desc: '마르디 고유의 플라워 패턴 자수가 크게 수놓아진 사랑스러운 파스텔 가디건입니다.'
  },
  {
    id: 6,
    name: '버튼 니트 카라 셔츠',
    brand: '헤드메이너',
    price: 135000,
    type: 'shirt',
    color: '#1e293b',
    imageUrl: 'https://images.unsplash.com/photo-1620012253295-c15bc3e65378?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.farfetch.com/kr/shopping/men/hed-mayner/items.aspx',
    gender: 'male',
    style: 'minimal',
    personalColor: 'winter',
    bodyShape: 'H형 (직사각형형)',
    desc: '단정하고 우아한 드레이프성이 돋보이는 니트 조직 카라 셔츠입니다. 차분한 댄디룩에 적합합니다.'
  },
  {
    id: 7,
    name: '피치 코랄 에센셜 티셔츠',
    brand: '에이카화이트',
    price: 39000,
    type: 'tshirt',
    color: '#fdba74',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.musinsa.com/brands/aecawhite',
    gender: 'unisex',
    style: 'casual',
    personalColor: 'spring',
    bodyShape: '모래시계형',
    desc: '피치 살구 컬러감이 산뜻한 코튼 티셔츠입니다. 봄 웜톤의 얼굴빛을 환히 밝혀줍니다.'
  },
  {
    id: 8,
    name: '보헤미안 플레어 롱 원피스',
    brand: '앤아더스토리즈',
    price: 125000,
    type: 'dress',
    color: '#8b5cf6',
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.stories.com/kr_kr/index.html',
    gender: 'female',
    style: 'lovely',
    personalColor: 'summer',
    bodyShape: '삼각형형 (골반발달형)',
    desc: '골반 실루엣은 가려주고 상체의 가녀린 선을 강조해주는 에스닉한 플레어 롱 드레스입니다.'
  },
  {
    id: 9,
    name: '올리브 카키 필드 자켓',
    brand: '바버',
    price: 320000,
    type: 'jacket',
    color: '#065F46',
    imageUrl: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.barbour.com/',
    gender: 'male',
    style: 'casual',
    personalColor: 'autumn',
    bodyShape: '역삼각형형',
    desc: '방수 기능성 왁스 코팅 원단의 올리브 카키 필드 자켓입니다. 남성적인 무게감을 연출합니다.'
  },
  {
    id: 10,
    name: '볼륨 벌룬 퍼프 니트',
    brand: '마인드브릿지',
    price: 59000,
    type: 'knitwear',
    color: '#a78bfa',
    imageUrl: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.tbhshop.co.kr/mindbridge',
    gender: 'female',
    style: 'lovely',
    personalColor: 'summer',
    bodyShape: '삼각형형 (골반발달형)',
    desc: '어깨 라인에 핀턱 퍼프 디테일이 들어가 상체 왜소함을 커버하고 페미닌함을 배가시켜 주는 니트입니다.'
  },
  {
    id: 11,
    name: '체리 레드 크롭 니트 가디건',
    brand: '자라',
    price: 49000,
    type: 'knitwear',
    color: '#be123c',
    imageUrl: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.zara.com/kr/',
    gender: 'female',
    style: 'street',
    personalColor: 'winter',
    bodyShape: '모래시계형',
    desc: '강렬한 체리 레드 컬러가 돋보이는 숏 기장 가디건입니다. 골반 핏 데님과 연출 시 힙합니다.'
  },
  {
    id: 12,
    name: '머스타드 스웻 셔츠',
    brand: '챔피온',
    price: 45000,
    type: 'hoodie',
    color: '#d97706',
    imageUrl: 'https://images.unsplash.com/photo-1578587018452-892bace94f12?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.musinsa.com/brands/champion',
    gender: 'unisex',
    style: 'casual',
    personalColor: 'autumn',
    bodyShape: 'H형 (직사각형형)',
    desc: '따뜻한 머스타드 옐로우 베이스의 기모 루즈핏 크루넥 스웻셔츠입니다.'
  },
  {
    id: 13,
    name: '아이보리 코튼 카라 자켓',
    brand: '코스(COS)',
    price: 150000,
    type: 'jacket',
    color: '#f8fafc',
    imageUrl: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.cos.com/',
    gender: 'unisex',
    style: 'minimal',
    personalColor: 'spring',
    bodyShape: 'H형 (직사각형형)',
    desc: '클린한 퓨어 크림 색상의 미니멀 데일리 면 재킷입니다. 정갈한 셋업 매칭이 가능합니다.'
  },
  {
    id: 14,
    name: '로열 블루 오버사이즈 롱 코트',
    brand: '아크네 스튜디오',
    price: 680000,
    type: 'coat',
    color: '#1e3a8a',
    imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.acnestudios.com/kr/ko/home',
    gender: 'unisex',
    style: 'minimal',
    personalColor: 'winter',
    bodyShape: '역삼각형형',
    desc: '도회적인 겨울 쿨톤의 카리스마를 살려주는 깊고 진한 울 캐시미어 롱코트입니다.'
  },
  {
    id: 15,
    name: '랩 테일러드 롱 원피스',
    brand: 'W컨셉',
    price: 168000,
    type: 'dress',
    color: '#1e293b',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.wconcept.co.kr/',
    gender: 'female',
    style: 'dandy',
    personalColor: 'autumn',
    bodyShape: '모래시계형',
    desc: '허리 랩 스트랩 벨트가 장착되어 골격의 굴곡을 우아하게 나타내주는 격식용 테일러드 원피스입니다.'
  },
  {
    id: 16,
    name: '윈저 스트라이프 클래식 셔츠',
    brand: '폴로 랄프로렌',
    price: 179000,
    type: 'shirt',
    color: '#0284c7',
    imageUrl: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.ralphlauren.co.kr/',
    gender: 'male',
    style: 'dandy',
    personalColor: 'spring',
    bodyShape: 'H형 (직사각형형)',
    desc: '청량한 스카이블루에 화이트 스트라이프가 배색된 폴로 시그니처 피트 드레스 셔츠입니다.'
  }
];

export default function Catalog({ profile, onSelectItem }) {
  const [filterAI, setFilterAI] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('all');

  // Calculate matching score for each item
  const getMatchScore = (item) => {
    let score = 0;
    
    // Style check (Max 30)
    if (profile.preferredStyle === item.style) {
      score += 30;
    }
    
    // Personal Color check (Max 30)
    if (profile.personalColor && profile.personalColor === item.personalColor) {
      score += 30;
    }
    
    // Body Shape check (Max 40)
    if (profile.bodyShape && profile.bodyShape.includes(item.bodyShape.split(' ')[0])) {
      score += 40;
    } else if (profile.bodyShape && item.bodyShape === 'H형 (직사각형형)' && profile.bodyShape.includes('H')) {
      score += 40;
    } else if (profile.bodyShape && item.bodyShape === '삼각형형 (골반발달형)' && profile.bodyShape.includes('삼각형')) {
      score += 40;
    }

    return score;
  };

  const processedItems = CLOTHES_CATALOG.map((item) => {
    const score = getMatchScore(item);
    const isRecommended = score >= 60; // Flag as AI recommendation if score is high
    return { ...item, matchScore: score, isRecommended };
  }).sort((a, b) => b.matchScore - a.matchScore); // Recommend highest scores first

  const filteredItems = processedItems.filter((item) => {
    // Filter by AI recommendation toggle
    if (filterAI && !item.isRecommended) return false;
    
    // Filter by gender matching
    if (profile.gender !== 'unisex' && item.gender !== 'unisex' && item.gender !== profile.gender) {
      return false;
    }

    // Filter by Category style
    if (selectedStyle !== 'all' && item.style !== selectedStyle) return false;

    return true;
  });

  return (
    <div>
      <div className="hero-section" style={{ marginBottom: '24px' }}>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <h2 className="serif-heading" style={{ fontSize: '64px', marginBottom: '16px' }}>AI Style Catalog</h2>
          <p style={{ color: 'var(--color-ash)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            {profile.nickname}님의 선호 스타일({profile.preferredStyle.toUpperCase()})
            {profile.bodyShape && `, 체형(${profile.bodyShape})`}
            {profile.personalColor && `, 퍼스널 컬러(${profile.personalColor.toUpperCase()})`}에 맞는 의상을 엄선했습니다.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', padding: '8px 16px', borderRadius: '12px', fontSize: '14px', fontWeight: '600' }}>
            <input
              type="checkbox"
              checked={filterAI}
              onChange={(e) => setFilterAI(e.target.checked)}
              style={{ accentColor: '#10b981', cursor: 'pointer' }}
            />
            ✨ AI 맞춤 추천만 보기
          </label>

          <select
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value)}
            className="form-input"
            style={{ padding: '8px 16px', fontSize: '14px' }}
          >
            <option value="all">모든 스타일</option>
            <option value="casual">캐주얼</option>
            <option value="minimal">미니멀</option>
            <option value="street">스트릿</option>
            <option value="dandy">댄디</option>
            <option value="lovely">러블리</option>
          </select>
        </div>

      {filteredItems.length > 0 ? (
        <div className="catalog-grid">
          {filteredItems.map((item) => {
            const hasGoodMatch = item.matchScore >= 60;
            return (
               <div
                key={item.id}
                className="catalog-card"
                onClick={() => onSelectItem(item)}
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
              >
                {hasGoodMatch && (
                  <div className="card-badge recom">
                    AI 매칭 {item.matchScore}%
                  </div>
                )}
                <div className="product-image-container" style={{ padding: 0, overflow: 'hidden', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                
                <div className="product-details" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span className="product-brand">{item.brand}</span>
                  <h3 className="product-name">{item.name}</h3>

                  <div className="tag-list" style={{ marginTop: 'auto', paddingTop: '8px' }}>
                    {profile.personalColor && item.personalColor === profile.personalColor && (
                      <span className="recom-tag color">🎨 {item.personalColor.toUpperCase()} 톤</span>
                    )}
                    {profile.bodyShape && (item.bodyShape.includes(profile.bodyShape.split(' ')[0]) || (item.bodyShape === 'H형 (직사각형형)' && profile.bodyShape.includes('H'))) && (
                      <span className="recom-tag body">📐 체형보완</span>
                    )}
                  </div>

                  <div className="product-bottom" style={{ marginTop: '12px' }}>
                    <span className="product-price">{item.price.toLocaleString()}원</span>
                    <span className="gender-indicator unisex" style={{ fontSize: '10px', padding: '2px 6px' }}>
                      {item.gender === 'male' ? '남성' : item.gender === 'female' ? '여성' : '공용'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-card empty-state">
          <span style={{ fontSize: '48px', display: 'block', marginBottom: '12px' }}>🔍</span>
          <p>필터링 조건에 일치하는 추천 의류가 없습니다.</p>
        </div>
      )}
    </div>
  );
}
