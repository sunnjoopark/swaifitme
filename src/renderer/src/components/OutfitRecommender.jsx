import React, { useState } from 'react';

const PREDEFINED_OUTFITS = [
  {
    category: 'water',
    keywords: ['물놀이', '수영', '워터파크', '수영장', '바다', '비치', '해변', 'beach', 'swim'],
    title: '워터파크 & 비치 스윔웨어 룩 🌊',
    desc: '물놀이에 최적화된 편안하고 스포티한 스윔웨어 세트입니다. 뜨거운 태양 아래서도 피부를 보호하고 스타일을 유지하세요.',
    vibeImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 401,
        name: '에센셜 집업 래쉬가드',
        brand: '배럴(BARREL)',
        price: 79000,
        imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.getbarrel.com/'
      },
      {
        id: 402,
        name: '배기스 쇼츠 (보드숏 5인치)',
        brand: '파타고니아',
        price: 89000,
        imageUrl: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.patagonia.co.kr/'
      },
      {
        id: 403,
        name: '리커버리 조리 (플립플랍)',
        brand: '우포스',
        price: 69000,
        imageUrl: 'https://images.unsplash.com/photo-1506085600263-1250262174a7?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.oofos.co.kr/'
      }
    ]
  },
  {
    category: 'travel',
    keywords: ['여행', 'travel', '관광', '투어', '트립'],
    title: '{LOCATION} 시티 워킹룩 🚶‍♂️',
    desc: '하루 종일 걸어도 편안하면서, 이국적인 야경을 배경으로 사진 찍을 때 힙하게 나오는 힙 & 스트릿 트래블 룩입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 101,
        name: '오버핏 그래픽 반팔 티셔츠',
        brand: 'LMC',
        price: 39000,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop',
        link: 'https://layerstore.kr/'
      },
      {
        id: 102,
        name: '나일론 와이드 카고 팬츠',
        brand: '커버낫',
        price: 89000,
        imageUrl: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=400&auto=format&fit=crop',
        link: 'https://covernat.net/'
      },
      {
        id: 103,
        name: '경량 메신저 크로스백',
        brand: '잔스포츠',
        price: 45000,
        imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.musinsa.com/brands/jansport'
      }
    ]
  },
  {
    category: 'wedding',
    keywords: ['결혼식', '하객', '격식', 'wedding', '포멀', '정장'],
    title: '센스 있는 하객 셋업 룩 👔',
    desc: '신랑/신부보다 튀지 않으면서도 단정하고 세련된 인상을 남길 수 있는 모던 & 미니멀 하객 코디입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1594938298596-eb5fd3f5b5f3?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 201,
        name: '미니멀 싱글 재킷',
        brand: '무신사 스탠다드',
        price: 79000,
        imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.musinsa.com/brands/musinsastandard'
      },
      {
        id: 202,
        name: '히든 밴딩 테일러드 슬랙스',
        brand: '무신사 스탠다드',
        price: 39000,
        imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.musinsa.com/brands/musinsastandard'
      },
      {
        id: 203,
        name: '스퀘어토 더비 슈즈',
        brand: '조셉트',
        price: 119000,
        imageUrl: 'https://images.unsplash.com/photo-1614252339460-e1b9b4a1b0b5?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.musinsa.com/brands/josepht'
      }
    ]
  },
  {
    category: 'date',
    keywords: ['데이트', '소개팅', 'date', '카페', '러블리', '여친', '남친'],
    title: '성공률 100% 로맨틱 룩 ☕',
    desc: '따뜻하고 부드러운 인상을 주는 톤온톤 컬러 조합으로, 카페 데이트나 소개팅에 최적화된 룩입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 301,
        name: '소프트 케이블 니트 가디건',
        brand: 'Mardi Mercredi',
        price: 135000,
        imageUrl: 'https://images.unsplash.com/photo-1434389678232-040798b67113?q=80&w=400&auto=format&fit=crop',
        link: 'https://mardimercredi.com/'
      },
      {
        id: 302,
        name: '스트레이트 크림 데님',
        brand: '유니클로',
        price: 49000,
        imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.uniqlo.com/kr/ko/'
      }
    ]
  },
  {
    category: 'school',
    keywords: ['학교', '등교', '캠퍼스', '개강', '수업', '학생', 'school', 'campus'],
    title: '캠퍼스 꾸안꾸 룩 🎒',
    desc: '활동하기 편하면서도 센스 있는, 대학생 감성의 캐주얼 캠퍼스 룩입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 601,
        name: '오버핏 바시티 자켓',
        brand: '디스이즈네버댓',
        price: 159000,
        imageUrl: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=400&auto=format&fit=crop',
        link: 'https://thisisneverthat.com/'
      },
      {
        id: 602,
        name: '카고 파라슈트 팬츠',
        brand: '와릿이즌',
        price: 69000,
        imageUrl: 'https://images.unsplash.com/photo-1624378440846-9e3271708846?q=80&w=400&auto=format&fit=crop',
        link: 'https://whatitisnt.co.kr/'
      }
    ]
  },
  {
    category: 'dining',
    keywords: ['식사', '레스토랑', '저녁', '다이닝', '오마카세', '파인다이닝', '모임', '약속'],
    title: '분위기 있는 다이닝 룩 🍷',
    desc: '좋은 사람들과의 식사 자리에 어울리는 깔끔하고 고급스러운 무드의 코디입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 701,
        name: '캐시미어 블렌드 하프넥 니트',
        brand: '쿠어(COOR)',
        price: 89000,
        imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=400&auto=format&fit=crop',
        link: 'https://coor.kr/'
      },
      {
        id: 702,
        name: '세미 와이드 슬랙스',
        brand: '컨셉원',
        price: 59000,
        imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.concepts1one.co.kr/'
      }
    ]
  },
  {
    category: 'work',
    keywords: ['출근', '직장', '회사', '미팅', '오피스', 'work', 'office', '비즈니스'],
    title: '프로페셔널 비즈니스 캐주얼 💼',
    desc: '신뢰감을 주면서도 트렌디함을 잃지 않는 현대적인 오피스 워크웨어입니다.',
    vibeImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 801,
        name: '링클프리 옥스포드 셔츠',
        brand: '폴로 랄프로렌',
        price: 189000,
        imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.ralphlauren.co.kr/'
      },
      {
        id: 802,
        name: '테이퍼드 코튼 치노 팬츠',
        brand: '지오다노',
        price: 49000,
        imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.giordano.co.kr/'
      }
    ]
  },
  {
    category: 'exercise',
    keywords: ['운동', '헬스', '러닝', '등산', '스포츠', 'workout', 'gym', '산책'],
    title: '액티브 스포티 & 애슬레저 룩 🏃‍♂️',
    desc: '기능성과 핏을 모두 잡은 편안한 애슬레저 코디로 운동할 때도 스타일리시하게.',
    vibeImage: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop',
    items: [
      {
        id: 901,
        name: '드라이핏 러닝 후디',
        brand: '나이키',
        price: 99000,
        imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.nike.com/'
      },
      {
        id: 902,
        name: '경량 조거 팬츠',
        brand: '룰루레몬',
        price: 159000,
        imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=400&auto=format&fit=crop',
        link: 'https://www.lululemon.co.kr/'
      }
    ]
  }
];

const DEFAULT_OUTFIT = {
  title: '에센셜 데일리 꾸안꾸 룩 👟',
  desc: '언제 어디서나 무난하고 세련되게 입을 수 있는 활용도 만점의 일상 코디입니다.',
  vibeImage: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=800&auto=format&fit=crop',
  items: [
    {
      id: 501,
      name: '로고 스웻 셔츠',
      brand: '챔피온',
      price: 55000,
      imageUrl: 'https://images.unsplash.com/photo-1578587018452-892bace94f12?q=80&w=400&auto=format&fit=crop',
      link: 'https://www.musinsa.com/brands/champion'
    },
    {
      id: 502,
      name: '와이드 스트레이트 인디고 데님',
      brand: '리바이스',
      price: 129000,
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=400&auto=format&fit=crop',
      link: 'https://www.levi.co.kr/'
    }
  ]
};

export default function OutfitRecommender({ profile, onPurchaseSuccess }) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  const extractLocation = (text) => {
    // Matches "일본 여행", "상하이 여행", "유럽 여행" etc.
    const match = text.match(/([가-힣a-zA-Z]+)\s*(?:여행|트립|투어)/);
    return match ? match[1] : '트렌디';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setResult(null);

    // Simulate AI processing time
    setTimeout(() => {
      let matchedOutfit = null;
      const lowerQuery = query.toLowerCase();

      // Find the first matching predefined outfit
      for (const outfit of PREDEFINED_OUTFITS) {
        if (outfit.keywords.some(kw => lowerQuery.includes(kw))) {
          // Clone the object to not mutate the original
          matchedOutfit = { ...outfit };
          break;
        }
      }

      // If no match found, use default
      if (!matchedOutfit) {
        matchedOutfit = { ...DEFAULT_OUTFIT };
      }

      // Dynamic Title processing
      if (matchedOutfit.category === 'travel') {
        const location = extractLocation(query);
        matchedOutfit.title = matchedOutfit.title.replace('{LOCATION}', location);
      } else if (matchedOutfit.title.includes('{LOCATION}')) {
        matchedOutfit.title = matchedOutfit.title.replace('{LOCATION}', '스페셜');
      }

      setResult(matchedOutfit);
      setIsSearching(false);
    }, 1000);
  };

  const handleBuyExternal = (link) => {
    window.open(link, '_blank');
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="glass-card" style={{ padding: '30px', textAlign: 'center', marginBottom: '30px' }}>
        <h2 className="serif-heading" style={{ fontSize: '40px', marginBottom: '16px' }}>목적별 코디 추천</h2>
        <p style={{ color: 'var(--color-ash)', marginBottom: '24px', fontSize: '16px' }}>
          어디로 가시나요? 어떤 자리인가요? <br/>
          목적과 상황(TPO)을 자유롭게 입력하시면 상/하의 완벽한 코디 세트를 찾아드립니다.
        </p>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', maxWidth: '600px', margin: '0 auto' }}>
          <input
            type="text"
            className="form-input"
            placeholder="예) 일본 여행, 이번 주말 물놀이, 대학 동기 결혼식"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ flex: 1, padding: '16px 20px', fontSize: '16px', borderRadius: '16px' }}
          />
          <button type="submit" className="btn btn-accent" style={{ padding: '0 32px', fontSize: '16px', borderRadius: '16px' }} disabled={isSearching}>
            {isSearching ? '분석 중...' : '코디 찾기 🔍'}
          </button>
        </form>
      </div>

      {isSearching && (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div className="loading-spinner" style={{ margin: '0 auto 16px auto', width: '40px', height: '40px' }}></div>
          <p style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>AI가 입력하신 상황을 분석하여 최적의 아이템들을 매칭하고 있습니다...</p>
        </div>
      )}

      {result && !isSearching && (
        <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
          {/* Main Vibe Image */}
          <div style={{ width: '100%', height: '350px', position: 'relative' }}>
            <img src={result.vibeImage} alt="Outfit Vibe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,1) 0%, rgba(15,23,42,0) 100%)' }}></div>
            <div style={{ position: 'absolute', bottom: '30px', left: '30px', right: '30px' }}>
              <span className="card-badge recom" style={{ marginBottom: '12px' }}>AI 매칭률 98%</span>
              <h3 style={{ fontSize: '32px', fontWeight: '800', color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{result.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '16px', marginTop: '8px', maxWidth: '600px' }}>{result.desc}</p>
            </div>
          </div>

          {/* Outfit Components */}
          <div style={{ padding: '30px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', borderBottom: '1px solid var(--color-dove)', paddingBottom: '12px', color: 'var(--color-ink)' }}>
              👖 구성 아이템 ({result.items.length}종)
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              {result.items.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '16px', background: 'var(--color-pure-white)', padding: '16px', borderRadius: '16px', border: '1px solid var(--color-dove)', alignItems: 'center' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: 'var(--color-fog)' }}>
                    <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '12px', color: 'var(--color-graphite)' }}>{item.brand}</span>
                    <h5 style={{ fontSize: '15px', fontWeight: '500', margin: '4px 0 8px 0', color: 'var(--color-ink)' }}>{item.name}</h5>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '15px', fontWeight: '600', color: 'var(--color-ink)' }}>{item.price.toLocaleString()}원</span>
                      <button 
                        onClick={() => handleBuyExternal(item.link)}
                        style={{ background: 'transparent', border: '1px solid var(--color-dove)', color: 'var(--color-ink)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--color-fog)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
                      >
                        공식몰 🌐
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <button 
                className="btn btn-accent" 
                style={{ padding: '16px 32px', fontSize: '16px', borderRadius: '30px', boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)' }}
                onClick={() => {
                  const history = JSON.parse(localStorage.getItem('purchase_history') || '[]');
                  const dateStr = new Date().toLocaleDateString('ko-KR', {
                    year: 'numeric', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  });
                  
                  const newPurchases = result.items.map(item => ({
                    id: Date.now() + Math.random(),
                    itemName: item.name,
                    brand: item.brand,
                    price: item.price,
                    type: item.type || 'outfit_set',
                    color: item.color || '#000',
                    date: dateStr,
                    payMethod: '코디 세트 일괄 결제'
                  }));
                  
                  localStorage.setItem('purchase_history', JSON.stringify([...newPurchases, ...history]));
                  
                  if (onPurchaseSuccess) {
                    onPurchaseSuccess();
                  }
                }}
              >
                🛍️ 이 코디 세트 전체 담기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
