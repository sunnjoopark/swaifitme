import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Catalog from './components/Catalog';
import BodyAnalyzer from './components/BodyAnalyzer';
import PersonalColorQuiz from './components/PersonalColorQuiz';
import OutfitRecommender from './components/OutfitRecommender';
import { PaymentModal, MyPage } from './components/PaymentModal';

function App() {
  const [profile, setProfile] = useState(null);
  const [currentPage, setCurrentPage] = useState('catalog'); // catalog, scanner, quiz, mypage, detail, outfit
  const [selectedItem, setSelectedItem] = useState(null);
  const [paymentItem, setPaymentItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('user_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleLogin = (userProfile) => {
    setProfile(userProfile);
    setCurrentPage('catalog');
  };

  const handleLogout = () => {
    localStorage.removeItem('user_profile');
    localStorage.removeItem('purchase_history');
    setProfile(null);
    setSelectedItem(null);
  };

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setCurrentPage('detail');
  };

  const handleOpenPayment = (item) => {
    setPaymentItem(item);
  };

  const handlePaymentSuccess = (purchaseDetail) => {
    setPaymentItem(null);
    setToastMessage('🎉 결제가 승인되어 구매가 완료되었습니다!');
    
    // Auto redirect to My Page to see purchase list
    setTimeout(() => {
      setToastMessage('');
      setCurrentPage('mypage');
    }, 2500);
  };

  const handleBuyExternal = (item) => {
    if (item.link) {
      window.open(item.link, '_blank');
    }
  };

  if (!profile) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">⚡</div>
          <span className="logo-text">FitMe</span>
        </div>

        <nav className="nav-links">
          <div
            className={`nav-item ${currentPage === 'catalog' || currentPage === 'detail' ? 'active' : ''}`}
            onClick={() => setCurrentPage('catalog')}
          >
            <span>🛍️</span>
            <span>추천 카탈로그</span>
          </div>
          <div
            className={`nav-item ${currentPage === 'outfit' ? 'active' : ''}`}
            onClick={() => setCurrentPage('outfit')}
          >
            <span>✈️</span>
            <span>목적별 코디 (TPO)</span>
          </div>
          <div
            className={`nav-item ${currentPage === 'scanner' ? 'active' : ''}`}
            onClick={() => setCurrentPage('scanner')}
          >
            <span>🤖</span>
            <span>AI 체형 분석</span>
          </div>
          <div
            className={`nav-item ${currentPage === 'quiz' ? 'active' : ''}`}
            onClick={() => setCurrentPage('quiz')}
          >
            <span>🎨</span>
            <span>퍼스널 컬러 진단</span>
          </div>
          <div
            className={`nav-item ${currentPage === 'mypage' ? 'active' : ''}`}
            onClick={() => setCurrentPage('mypage')}
          >
            <span>👤</span>
            <span>마이 페이지</span>
          </div>
        </nav>

        {/* User Summary Widget */}
        <div className="user-profile-summary">
          <div className="avatar">
            {profile.nickname.charAt(0).toUpperCase()}
          </div>
          <div className="user-info">
            <span className="user-name">{profile.nickname}님</span>
            <span className="user-tag">
              {profile.personalColor ? `${profile.personalColor.toUpperCase()} 톤` : '컬러 미진단'} / {profile.bodyShape ? profile.bodyShape.split(' ')[0] : '체형 미진단'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Panel Viewport */}
      <main className="main-content">
        {currentPage === 'catalog' && (
          <Catalog profile={profile} onSelectItem={handleSelectItem} />
        )}

        {currentPage === 'outfit' && (
          <OutfitRecommender profile={profile} onPurchaseSuccess={handlePaymentSuccess} />
        )}

        {currentPage === 'scanner' && (
          <BodyAnalyzer profile={profile} onUpdateProfile={setProfile} />
        )}

        {currentPage === 'quiz' && (
          <PersonalColorQuiz profile={profile} onUpdateProfile={setProfile} />
        )}

        {currentPage === 'mypage' && (
          <MyPage profile={profile} onUpdateProfile={setProfile} onLogout={handleLogout} />
        )}

        {/* Product Detail View */}
        {currentPage === 'detail' && selectedItem && (
          <div className="glass-card" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <button className="btn btn-secondary" onClick={() => setCurrentPage('catalog')} style={{ padding: '8px 16px', fontSize: '13px', marginBottom: '24px' }}>
              ⬅️ 목록으로 돌아가기
            </button>

            <div className="detail-layout">
              {/* Product Visual */}
              <div className="detail-img-card" style={{ padding: 0, overflow: 'hidden', background: 'var(--color-fog)' }}>
                <img 
                  src={selectedItem.imageUrl} 
                  alt={selectedItem.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              {/* Product Info */}
              <div className="detail-info">
                <span className="product-brand" style={{ fontSize: '14px' }}>{selectedItem.brand}</span>
                <h2 className="detail-title">{selectedItem.name}</h2>
                <div className="detail-price-box">
                  {selectedItem.price.toLocaleString()} 원
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', margin: '10px 0' }}>
                  {selectedItem.desc}
                </p>

                {/* AI Matching Info */}
                <div style={{ background: 'var(--color-fog)', border: '1px solid var(--color-dove)', borderRadius: '16px', padding: '20px', marginTop: '10px' }}>
                  <h4 style={{ fontWeight: '600', color: 'var(--color-rust)', marginBottom: '12px', fontSize: '15px' }}>✨ AI 매칭 분석</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--color-graphite)' }}>선호 스타일 매치</span>
                      <span style={{ fontWeight: '500', color: profile.preferredStyle === selectedItem.style ? 'var(--color-ink)' : 'var(--color-ash)' }}>
                        {profile.preferredStyle === selectedItem.style ? '일치 (적극 권장)' : '대체 추천'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--color-graphite)' }}>퍼스널 컬러 보완</span>
                      <span style={{ fontWeight: '500', color: profile.personalColor === selectedItem.personalColor ? 'var(--color-ink)' : 'var(--color-ash)' }}>
                        {profile.personalColor ? (profile.personalColor === selectedItem.personalColor ? `${selectedItem.personalColor.toUpperCase()} 톤 보완` : '기타 스펙트럼') : '진단 필요'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--color-graphite)' }}>체형 단점 커버</span>
                      <span style={{ fontWeight: '500', color: (profile.bodyShape && (selectedItem.bodyShape.includes(profile.bodyShape.split(' ')[0]) || (selectedItem.bodyShape === 'H형 (직사각형형)' && profile.bodyShape.includes('H')))) ? 'var(--color-ink)' : 'var(--color-ash)' }}>
                        {profile.bodyShape ? ((selectedItem.bodyShape.includes(profile.bodyShape.split(' ')[0]) || (selectedItem.bodyShape === 'H형 (직사각형형)' && profile.bodyShape.includes('H'))) ? `${selectedItem.bodyShape.split(' ')[0]} 보완 맞춤형` : '보통 매칭') : '분석 필요'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-actions" style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn btn-secondary" onClick={() => handleBuyExternal(selectedItem)} style={{ flex: 1, padding: '16px', fontSize: '14px' }}>
                    🌐 원본 쇼핑몰 보기
                  </button>
                  <button className="btn btn-accent" onClick={() => handleOpenPayment(selectedItem)} style={{ flex: 1, padding: '16px', fontSize: '14px' }}>
                    💳 앱 내 바로 구매
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Global Payment Popup */}
      {paymentItem && (
        <PaymentModal
          item={paymentItem}
          onClose={() => setPaymentItem(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {/* Success Toast */}
      {toastMessage && (
        <div className="toast-msg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
