import React, { useState } from 'react';

// Payment Modal Component
export function PaymentModal({ item, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [payMethod, setPayMethod] = useState('card');

  const handlePaySubmit = () => {
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      setLoading(false);
      
      // Save purchase to LocalStorage history
      const history = JSON.parse(localStorage.getItem('purchase_history') || '[]');
      const newPurchase = {
        id: Date.now(),
        itemName: item.name,
        brand: item.brand,
        price: item.price,
        type: item.type,
        color: item.color,
        date: new Date().toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        payMethod: payMethod === 'card' ? '신용카드' : payMethod === 'naver' ? '네이버페이' : '카카오페이'
      };
      
      localStorage.setItem('purchase_history', JSON.stringify([newPurchase, ...history]));
      
      if (onSuccess) {
        onSuccess(newPurchase);
      }
    }, 1500);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {!loading ? (
          <>
            <h3 className="modal-title">💳 주문 / 결제</h3>
            <p className="modal-desc" style={{ marginBottom: '16px' }}>아래 제품을 안전하게 결제합니다.</p>
            
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', borderRadius: '16px', padding: '16px', textAlign: 'left', marginBottom: '20px' }}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>{item.brand}</div>
              <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '16px', margin: '4px 0' }}>{item.name}</div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#a78bfa', marginTop: '10px' }}>{item.price.toLocaleString()} 원</div>
            </div>

            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">결제 수단 선택</label>
              <div className="grid-selector" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <div
                  className={`select-card ${payMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPayMethod('card')}
                  style={{ padding: '12px 8px' }}
                >
                  <span style={{ fontSize: '18px' }}>💳</span>
                  <span className="select-card-title" style={{ fontSize: '12px' }}>신용카드</span>
                </div>
                <div
                  className={`select-card ${payMethod === 'naver' ? 'selected' : ''}`}
                  onClick={() => setPayMethod('naver')}
                  style={{ padding: '12px 8px' }}
                >
                  <span style={{ fontSize: '18px' }}>💚</span>
                  <span className="select-card-title" style={{ fontSize: '12px' }}>네이버페이</span>
                </div>
                <div
                  className={`select-card ${payMethod === 'kakao' ? 'selected' : ''}`}
                  onClick={() => setPayMethod('kakao')}
                  style={{ padding: '12px 8px' }}
                >
                  <span style={{ fontSize: '18px' }}>💛</span>
                  <span className="select-card-title" style={{ fontSize: '12px' }}>카카오페이</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
              <button className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>취소</button>
              <button className="btn" onClick={handlePaySubmit} style={{ flex: 1 }}>결제하기</button>
            </div>
          </>
        ) : (
          <div style={{ padding: '40px 0' }}>
            <div className="loading-spinner" style={{ margin: '0 auto 20px auto', width: '36px', height: '36px' }}></div>
            <h4 style={{ fontWeight: '700', fontSize: '18px' }}>보안 결제 진행 중...</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>결제사 API 통신망 연결 상태를 검증하고 있습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// My Page History Component
export function MyPage({ profile, onUpdateProfile, onLogout }) {
  const [measurements, setMeasurements] = useState(profile.bodyMeasurements || {
    height: '',
    weight: '',
    shoe: '',
    waist: ''
  });

  const handleSaveMeasurements = () => {
    const updatedProfile = { ...profile, bodyMeasurements: measurements };
    localStorage.setItem('user_profile', JSON.stringify(updatedProfile));
    if (onUpdateProfile) {
      onUpdateProfile(updatedProfile);
    }
    alert('신체 정보가 저장되었습니다.');
  };
  const history = JSON.parse(localStorage.getItem('purchase_history') || '[]');

  const getStyleKoreanName = (style) => {
    const names = {
      casual: '캐주얼',
      minimal: '미니멀',
      street: '스트릿',
      dandy: '댄디',
      lovely: '러블리'
    };
    return names[style] || style;
  };

  const getPersonalColorKoreanName = (color) => {
    const names = {
      spring: '봄 웜톤 (Spring Warm)',
      summer: '여름 쿨톤 (Summer Cool)',
      autumn: '가을 웜톤 (Autumn Warm)',
      winter: '겨울 쿨톤 (Winter Cool)'
    };
    return names[color] || '미진단';
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '800' }}>👤 마이 프로필 / 피팅 센터</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
            나의 신체 정보 및 스타일 세팅, 구매한 이력을 확인할 수 있습니다.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={onLogout} style={{ padding: '8px 16px', fontSize: '13px' }}>
          로그아웃 🔒
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* Profile Card */}
        <div className="glass-card" style={{ marginBottom: 0 }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', borderBottom: '1px solid var(--color-dove)', paddingBottom: '12px', marginBottom: '16px', color: 'var(--color-ink)' }}>⚙️ 기본 정보</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>닉네임</span>
              <span style={{ fontWeight: '600' }}>{profile.nickname}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>성별</span>
              <span style={{ fontWeight: '600' }}>{profile.gender === 'male' ? '남성' : profile.gender === 'female' ? '여성' : '성별무관'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>선호 스타일</span>
              <span style={{ fontWeight: '600' }}>{getStyleKoreanName(profile.preferredStyle)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-graphite)' }}>퍼스널 컬러</span>
              <span style={{ fontWeight: '600', color: profile.personalColor ? 'var(--color-rust)' : 'var(--color-ash)' }}>
                {getPersonalColorKoreanName(profile.personalColor)}
              </span>
            </div>
          </div>
        </div>

        {/* Body shape Card */}
        <div className="glass-card" style={{ marginBottom: 0 }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', borderBottom: '1px solid var(--color-dove)', paddingBottom: '12px', marginBottom: '16px', color: 'var(--color-ink)' }}>📐 체형 분석 수치</h3>
          
          {profile.bodyShape && profile.bodyDetails ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>종합 체형</span>
                <span style={{ fontWeight: '700', color: 'var(--accent-neon-green)' }}>{profile.bodyShape}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>어깨 너비</span>
                <span>{profile.bodyDetails.measurements.shoulder} px</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>허리 너비</span>
                <span>{profile.bodyDetails.measurements.waist} px</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>골반 너비</span>
                <span>{profile.bodyDetails.measurements.hip} px</span>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--color-graphite)' }}>
              <span style={{ fontSize: '32px', display: 'block', marginBottom: '8px' }}>🤖</span>
              <span>체형 측정 이력이 없습니다. 좌측 메뉴의 'AI 체형 분석'을 진행해주세요.</span>
            </div>
          )}
        </div>

        {/* Physical Measurements Card */}
        <div className="glass-card" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-dove)', paddingBottom: '12px', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--color-ink)', margin: 0 }}>📏 나의 신체 정보 (수동 입력)</h3>
            <button className="btn btn-accent" onClick={handleSaveMeasurements} style={{ padding: '6px 16px', fontSize: '13px', height: 'auto', borderRadius: '30px' }}>저장하기</button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">키 (cm)</label>
              <input type="number" className="form-input" placeholder="예: 170" value={measurements.height} onChange={e => setMeasurements({...measurements, height: e.target.value})} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">몸무게 (kg)</label>
              <input type="number" className="form-input" placeholder="예: 60" value={measurements.weight} onChange={e => setMeasurements({...measurements, weight: e.target.value})} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">발 사이즈 (mm)</label>
              <input type="number" className="form-input" placeholder="예: 240" value={measurements.shoe} onChange={e => setMeasurements({...measurements, shoe: e.target.value})} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">허리 둘레 (inch)</label>
              <input type="number" className="form-input" placeholder="예: 28" value={measurements.waist} onChange={e => setMeasurements({...measurements, waist: e.target.value})} />
            </div>
          </div>
        </div>
      </div>

      {/* Purchase History */}
      <div className="glass-card">
        <h3 style={{ fontSize: '18px', fontWeight: '600', borderBottom: '1px solid var(--color-dove)', paddingBottom: '12px', marginBottom: '16px', color: 'var(--color-ink)' }}>🛍️ 의류 구매 이력 ({history.length}건)</h3>
        
        {history.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {history.map((purchase) => (
              <div
                key={purchase.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--color-fog)',
                  border: '1px solid var(--color-dove)',
                  borderRadius: '12px',
                  padding: '16px'
                }}
              >
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--color-graphite)', display: 'block' }}>{purchase.date}</span>
                  <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--color-ash)' }}>{purchase.brand}</span>
                  <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--color-ink)', marginTop: '2px', display: 'block' }}>{purchase.itemName}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--color-ink)', display: 'block' }}>{purchase.price.toLocaleString()} 원</span>
                  <span style={{ fontSize: '11px', color: 'var(--color-graphite)', background: 'var(--color-pure-white)', border: '1px solid var(--color-dove)', padding: '2px 6px', borderRadius: '4px', marginTop: '4px', display: 'inline-block' }}>
                    {purchase.payMethod}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--color-graphite)' }}>
            <span style={{ fontSize: '32px', display: 'block', marginBottom: '8px' }}>📦</span>
            <span>최근 구매한 상품 내역이 없습니다.</span>
          </div>
        )}
      </div>
    </div>
  );
}
