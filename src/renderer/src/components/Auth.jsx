import React, { useState } from 'react';

const STYLES = [
  { id: 'casual', title: '캐주얼 (Casual)', icon: '👕' },
  { id: 'minimal', title: '미니멀 (Minimal)', icon: '🧥' },
  { id: 'street', title: '스트릿 (Streetwear)', icon: '🧢' },
  { id: 'dandy', title: '댄디 (Dandy)', icon: '👔' },
  { id: 'lovely', title: '러블리 (Lovely)', icon: '👗' },
];

export default function Auth({ onLogin }) {
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState('unisex');
  const [preferredStyle, setPreferredStyle] = useState('casual');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setError('닉네임을 입력해주세요.');
      return;
    }

    const profile = {
      nickname: nickname.trim(),
      gender,
      preferredStyle,
      personalColor: null, // Initialized as empty
      bodyShape: null,     // Initialized as empty
      bodyDetails: null    // Initialized as empty
    };

    localStorage.setItem('user_profile', JSON.stringify(profile));
    localStorage.setItem('purchase_history', JSON.stringify([]));
    
    if (onLogin) {
      onLogin(profile);
    }
  };

  return (
    <div className="auth-wrapper" style={{ background: 'linear-gradient(135deg, var(--color-sky-wash) 0%, var(--color-pure-white) 50%, var(--color-apricot-wash) 100%)' }}>
      <div className="auth-container glass-card">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div className="logo-icon" style={{ margin: '0 auto 16px auto', width: '50px', height: '50px', fontSize: '26px' }}>⚡</div>
          <h2 className="serif-heading" style={{ fontSize: '32px', marginBottom: '8px' }}>FitMe에 오신 것을 환영합니다</h2>
          <p style={{ color: 'var(--color-ash)', fontSize: '15px' }}>간단한 정보를 입력하고 맞춤형 스타일 서비스를 시작해보세요.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group">
            <label className="form-label">닉네임</label>
            <input
              type="text"
              className="form-input"
              placeholder="멋진 닉네임을 적어주세요"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                setError('');
              }}
            />
            {error && <span style={{ color: 'var(--danger-color)', fontSize: '12px', marginTop: '4px' }}>{error}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">성별</label>
            <div className="grid-selector" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div
                className={`select-card ${gender === 'male' ? 'selected' : ''}`}
                onClick={() => setGender('male')}
                style={{ padding: '12px' }}
              >
                <span style={{ fontSize: '20px' }}>🙋‍♂️</span>
                <span className="select-card-title">남성</span>
              </div>
              <div
                className={`select-card ${gender === 'female' ? 'selected' : ''}`}
                onClick={() => setGender('female')}
                style={{ padding: '12px' }}
              >
                <span style={{ fontSize: '20px' }}>🙋‍♀️</span>
                <span className="select-card-title">여성</span>
              </div>
              <div
                className={`select-card ${gender === 'unisex' ? 'selected' : ''}`}
                onClick={() => setGender('unisex')}
                style={{ padding: '12px' }}
              >
                <span style={{ fontSize: '20px' }}>⚧</span>
                <span className="select-card-title">성별무관</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">추구하는 스타일 (선호 스타일)</label>
            <div className="grid-selector">
              {STYLES.map((style) => (
                <div
                  key={style.id}
                  className={`select-card ${preferredStyle === style.id ? 'selected' : ''}`}
                  onClick={() => setPreferredStyle(style.id)}
                  style={{ padding: '14px 10px' }}
                >
                  <span className="select-card-icon" style={{ fontSize: '24px' }}>{style.icon}</span>
                  <span className="select-card-title" style={{ fontSize: '12px' }}>{style.title.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn" style={{ marginTop: '10px', padding: '14px' }}>
            시작하기 🚀
          </button>
        </form>
      </div>
    </div>
  );
}
