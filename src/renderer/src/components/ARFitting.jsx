import React, { useEffect, useRef, useState } from 'react';

// Get SVG Data URL of garments for Canvas rendering
const getSvgDataUrl = (type, color) => {
  let pathStr = "";
  if (type === 'hoodie') {
    pathStr = `<path d="M50,15 C45,15 35,22 30,28 L30,40 C30,42 32,44 34,44 L38,44 L38,85 C38,87 40,89 42,89 L58,89 C60,89 62,87 62,85 L62,44 L66,44 C68,44 70,42 70,40 L70,28 C65,22 55,15 50,15 Z" fill="${color}" /><path d="M50,15 C54,15 58,19 58,24 C58,29 54,33 50,33 C46,33 42,29 42,24 C42,19 46,15 50,15 Z" fill="#374151" opacity="0.8" /><rect x="44" y="48" width="12" height="15" rx="2" fill="#4b5563" />`;
  } else if (type === 'jacket') {
    pathStr = `<path d="M30,20 L26,30 L26,80 C26,82 28,84 30,84 L70,84 C72,84 74,82 74,80 L74,30 L70,20 L58,20 L58,84 L42,84 L42,20 Z" fill="${color}" /><polygon points="42,20 50,35 58,20" fill="#111827" /><line x1="42" y1="45" x2="58" y2="45" stroke="#1f2937" stroke-width="4" />`;
  } else if (type === 'coat') {
    pathStr = `<path d="M30,18 C28,18 26,20 26,22 L26,85 C26,87 28,89 30,89 L70,89 C72,89 74,87 74,85 L74,22 C74,20 72,18 70,18 L58,18 L58,89 L42,89 L42,18 Z" fill="${color}" /><polygon points="42,18 50,30 58,18 50,18" fill="#1f2937" /><circle cx="38" cy="45" r="2" fill="#ffffff" /><circle cx="38" cy="55" r="2" fill="#ffffff" /><circle cx="38" cy="65" r="2" fill="#ffffff" />`;
  } else if (type === 'dress') {
    pathStr = `<path d="M38,15 C34,15 32,25 32,32 L36,50 L20,85 C19,87 21,89 23,89 L77,89 C79,89 81,87 80,85 L64,50 L68,32 C68,25 66,15 62,15 Z" fill="${color}" />`;
  } else if (type === 'knitwear') {
    pathStr = `<path d="M30,20 L35,26 L42,23 L42,85 C42,87 44,89 46,89 L54,89 C56,89 58,87 58,85 L58,23 L65,26 L70,20 C65,16 55,16 50,16 Z" fill="${color}" /><path d="M42,25 C45,30 55,30 58,25 L58,85 L42,85 Z" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3" />`;
  } else {
    pathStr = `<path d="M30,20 L38,28 L42,25 L42,85 C42,87 44,89 46,89 L54,89 C56,89 58,87 58,85 L58,25 L62,28 L70,20 C65,15 55,15 50,15 C45,15 35,15 30,20 Z" fill="${color}" />`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200">${pathStr}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};

export default function ARFitting({ item, onBack, onBuy }) {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [imageSrc, setImageSrc] = useState(null);

  // Slider adjustments
  const [sizeScale, setSizeScale] = useState(1.0);
  const [yOffset, setYOffset] = useState(0.08); // Offset below shoulder center
  const [xOffset, setXOffset] = useState(0.0); // Offset horizontally

  const poseInstanceRef = useRef(null);
  const garmentImageRef = useRef(null);
  const latestLandmarksRef = useRef(null);

  // Load garment image
  useEffect(() => {
    const img = new Image();
    img.src = getSvgDataUrl(item.type, item.color);
    img.onload = () => {
      garmentImageRef.current = img;
      if (latestLandmarksRef.current) {
        drawAROverlay(latestLandmarksRef.current);
      }
    };
  }, [item]);

  // Initialize MediaPipe Pose
  useEffect(() => {
    if (!window.Pose) {
      setErrorMessage('MediaPipe Pose 라이브러리를 로드할 수 없습니다.');
      return;
    }

    try {
      const pose = new window.Pose({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
      });

      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      pose.onResults((results) => {
        if (results.poseLandmarks) {
          latestLandmarksRef.current = results.poseLandmarks;
          drawAROverlay(results.poseLandmarks);
        } else {
          setErrorMessage('사진에서 사람의 체형을 인식하지 못했습니다.');
        }
        setLoading(false);
      });

      poseInstanceRef.current = pose;
    } catch (err) {
      console.error(err);
      setErrorMessage('모션 캡처 모듈 초기화 에러');
    }
  }, []);

  // When sliders change, redraw
  useEffect(() => {
    if (latestLandmarksRef.current && imageSrc) {
      drawAROverlay(latestLandmarksRef.current);
    }
  }, [sizeScale, yOffset, xOffset, imageSrc]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setErrorMessage('');
    setLoading(true);
    latestLandmarksRef.current = null; // reset landmarks

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleImageLoad = async () => {
    if (imageRef.current && poseInstanceRef.current) {
      try {
        await poseInstanceRef.current.send({ image: imageRef.current });
      } catch (err) {
        console.error('Error processing image:', err);
        setErrorMessage('이미지 분석 중 오류가 발생했습니다.');
        setLoading(false);
      }
    }
  };

  const drawAROverlay = (landmarks) => {
    const canvas = canvasRef.current;
    if (!canvas || !garmentImageRef.current || !imageSrc || !imageRef.current) return;
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the uploaded background image
    const imgWidth = imageRef.current.naturalWidth;
    const imgHeight = imageRef.current.naturalHeight;
    const scale = Math.min(canvas.width / imgWidth, canvas.height / imgHeight);
    const x = (canvas.width - imgWidth * scale) / 2;
    const y = (canvas.height - imgHeight * scale) / 2;
    
    // Draw background image centered and scaled
    ctx.drawImage(imageRef.current, x, y, imgWidth * scale, imgHeight * scale);

    const lSh = landmarks[11];
    const rSh = landmarks[12];

    if (lSh && rSh && lSh.visibility > 0.5 && rSh.visibility > 0.5) {
      const midX = (lSh.x + rSh.x) / 2;
      const midY = (lSh.y + rSh.y) / 2;

      const shoulderDist = Math.sqrt(
        Math.pow(lSh.x - rSh.x, 2) + Math.pow(lSh.y - rSh.y, 2)
      ) * canvas.width;

      const angle = Math.atan2(rSh.y - lSh.y, rSh.x - lSh.x);

      ctx.save();
      // Translate to the middle point in absolute canvas coordinates based on the MediaPipe result
      // MediaPipe outputs normalized coordinates (0..1). Since the image was scaled/padded, MediaPipe 
      // is actually seeing the image in the exact format we drew?
      // Wait: we sent `imageRef.current` (the raw image) to MediaPipe, not the canvas!
      // So MediaPipe coordinates are relative to the raw image, not the canvas size.
      // We must map MediaPipe normalized coords (0..1) to the canvas coords considering scale and padding.
      
      const mappedMidX = x + (midX * imgWidth * scale);
      const mappedMidY = y + (midY * imgHeight * scale);
      const mappedShoulderDist = shoulderDist * scale; // Actually shoulderDist was using canvas.width, but it's based on raw image if we sent the img.
      
      // Let's correct shoulder dist
      const correctShoulderDist = Math.sqrt(
        Math.pow(lSh.x - rSh.x, 2) + Math.pow(lSh.y - rSh.y, 2)
      ) * (imgWidth * scale);

      ctx.translate(mappedMidX + (xOffset * imgWidth * scale), mappedMidY + (yOffset * imgHeight * scale));
      ctx.rotate(angle);

      const scaleMultiplier = sizeScale * 2.3;
      const garmentWidth = correctShoulderDist * scaleMultiplier;
      const garmentHeight = garmentWidth * 1.3;

      ctx.globalAlpha = 0.95;
      ctx.drawImage(
        garmentImageRef.current,
        -garmentWidth / 2,
        -garmentHeight * 0.12,
        garmentWidth,
        garmentHeight
      );

      ctx.restore();

      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      
      ctx.beginPath();
      ctx.arc(x + lSh.x * imgWidth * scale, y + lSh.y * imgHeight * scale, 6, 0, 2 * Math.PI);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x + rSh.x * imgWidth * scale, y + rSh.y * imgHeight * scale, 6, 0, 2 * Math.PI);
      ctx.stroke();
    }
  };

  const handleReset = () => {
    setSizeScale(1.0);
    setYOffset(0.08);
    setXOffset(0.0);
  };

  return (
    <div>
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '20px 30px' }}>
        <div>
          <button className="btn btn-secondary" onClick={onBack} style={{ padding: '8px 16px', fontSize: '13px', marginBottom: '8px' }}>
            ⬅️ 상품 상세로 돌아가기
          </button>
          <h2 style={{ fontSize: '22px', fontWeight: '800' }}>🕶️ 사진 가상 피팅 룸</h2>
        </div>
        <button className="btn btn-accent" onClick={() => onBuy(item)}>바로 구매하기 💳</button>
      </div>

      {errorMessage && (
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '12px', padding: '16px', color: 'var(--text-primary)', marginBottom: '20px' }}>
          ⚠️ {errorMessage}
        </div>
      )}

      <div className="ar-layout">
        {/* View */}
        <div className="scanner-container" style={{ aspectRatio: '4/3', height: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
          {imageSrc ? (
            <>
              <img 
                ref={imageRef} 
                src={imageSrc} 
                alt="User Fitting" 
                style={{ display: 'none' }} 
                onLoad={handleImageLoad} 
              />
              <canvas ref={canvasRef} width="640" height="480" className="scanner-canvas"></canvas>
            </>
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '48px', marginBottom: '12px' }}>🖼️</span>
              <p>전신 사진을 업로드해주세요.</p>
              <label className="btn" style={{ marginTop: '16px', cursor: 'pointer' }}>
                사진 선택
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
              </label>
            </div>
          )}
          {loading && imageSrc && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.5)', zIndex: 10 }}>
              <div className="loading-spinner"></div>
            </div>
          )}
        </div>

        {/* Sizing Controller */}
        <div className="ar-controls-panel glass-card">
          <h3 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid var(--card-border)', paddingBottom: '12px' }}>⚙️ 피팅 의류 세부 피트 조절</h3>
          
          <div className="control-item">
            <div className="control-header">
              <span>의류 사이즈 조절</span>
              <span>{(sizeScale * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.6"
              max="1.6"
              step="0.05"
              value={sizeScale}
              onChange={(e) => setSizeScale(parseFloat(e.target.value))}
              className="slider-input"
            />
          </div>

          <div className="control-item">
            <div className="control-header">
              <span>상하 위치 피트</span>
              <span>{(yOffset * 100).toFixed(0)}</span>
            </div>
            <input
              type="range"
              min="-0.1"
              max="0.3"
              step="0.01"
              value={yOffset}
              onChange={(e) => setYOffset(parseFloat(e.target.value))}
              className="slider-input"
            />
          </div>

          <div className="control-item">
            <div className="control-header">
              <span>좌우 위치 피트</span>
              <span>{(xOffset * 100).toFixed(0)}</span>
            </div>
            <input
              type="range"
              min="-0.2"
              max="0.2"
              step="0.01"
              value={xOffset}
              onChange={(e) => setXOffset(parseFloat(e.target.value))}
              className="slider-input"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
            {imageSrc && (
              <label className="btn btn-secondary" style={{ cursor: 'pointer', textAlign: 'center' }}>
                다른 사진으로 변경 🔄
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
              </label>
            )}
            <button className="btn btn-secondary" onClick={handleReset}>위치 및 크기 리셋 🔄</button>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '12px', fontSize: '12px', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
              💡 <b>조절 팁:</b> 정면에서 찍힌 전신 사진일수록 의류 피팅이 정확하게 합성됩니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
