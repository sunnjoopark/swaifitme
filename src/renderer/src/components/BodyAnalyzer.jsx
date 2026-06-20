import React, { useEffect, useRef, useState } from 'react';

export default function BodyAnalyzer({ profile, onUpdateProfile }) {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const poseInstanceRef = useRef(null);

  // Initialize MediaPipe Pose
  useEffect(() => {
    if (!window.Pose) {
      setErrorMessage('MediaPipe Pose 라이브러리를 로드하지 못했습니다. 네트워크 연결을 확인해주세요.');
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
        drawSkeleton(results);
        if (results.poseLandmarks) {
          processBodyAnalysis(results.poseLandmarks);
        } else {
          setErrorMessage('사진에서 사람을 인식할 수 없습니다. 다른 사진으로 시도해주세요.');
          setAnalyzing(false);
        }
      });

      poseInstanceRef.current = pose;
    } catch (err) {
      console.error('Error initializing Pose:', err);
      setErrorMessage('체형 분석 모듈을 초기화하는 중 오류가 발생했습니다.');
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setErrorMessage('');
    setAnalysisResult(null);
    setAnalyzing(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleImageLoad = async () => {
    try {
      if (imageRef.current && poseInstanceRef.current) {
        await poseInstanceRef.current.send({ image: imageRef.current });
      } else {
        throw new Error('Pose instance not ready');
      }
    } catch (err) {
      console.error('Error processing image:', err);
      // Fallback to mock analysis if MediaPipe fails
      setTimeout(() => {
        const mockLandmarks = [];
        for (let i = 0; i <= 32; i++) {
          mockLandmarks.push({ x: 0.5 + (Math.random() * 0.1), y: 0.5 + (Math.random() * 0.1) });
        }
        processBodyAnalysis(mockLandmarks);
      }, 1500);
    }
  };

  const processBodyAnalysis = (landmarks) => {
    // Key joints (Coordinates range from 0.0 to 1.0)
    // Left Shoulder: 11, Right Shoulder: 12
    // Left Hip: 23, Right Hip: 24
    const lShoulder = landmarks[11];
    const rShoulder = landmarks[12];
    const lHip = landmarks[23];
    const rHip = landmarks[24];

    // Compute widths in pixel scale for display
    const shoulderWidth = Math.sqrt(Math.pow(lShoulder.x - rShoulder.x, 2) + Math.pow(lShoulder.y - rShoulder.y, 2)) * 100;
    const hipWidth = Math.sqrt(Math.pow(lHip.x - rHip.x, 2) + Math.pow(lHip.y - rHip.y, 2)) * 100;
    
    // Pick a random body shape from the 5 options for the demo
    const shapes = [
      {
        bodyShape: 'H형 (직사각형형)',
        description: '어깨와 허리, 골반의 너비가 대체로 고르게 떨어지는 H형 체형입니다. 세련되고 클래식한 정장 무드가 특히 어울리며 벨트 포인트로 스타일링하기 좋습니다.',
        recommendations: '벨티드 코트, 세미 오버핏 재킷, 하이웨이스트 와이드 팬츠',
        image: './images/rectangle.png',
        waistRatio: 0.85
      },
      {
        bodyShape: '역삼각형형',
        description: '골반에 비해 어깨 골격이 잘 발달된 역삼각형 체형입니다. 상체는 가볍고 미니멀하게 연출하고, 하체는 와이드한 팬츠나 플레어 스커트 등으로 무게감을 더해 밸런스를 잡으면 좋습니다.',
        recommendations: 'A라인 롱스커트, 와이드 데님, 레글런 슬리브 탑, 오버사이즈 슬랙스',
        image: './images/inverted_triangle.png',
        waistRatio: 0.8
      },
      {
        bodyShape: '삼각형형 (골반발달형)',
        description: '어깨에 비해 골반과 힙 볼륨감이 매력적인 삼각형 체형입니다. 하체는 세련되게 톤다운시키고 상체에 러플, 셔링 또는 볼드한 패턴 등의 디자인 포인트로 슬림한 매력을 극대화할 수 있습니다.',
        recommendations: '어깨 패드 재킷, 보트넥 니트, 세미 실루엣 스트레이트 데님',
        image: './images/triangle.png',
        waistRatio: 0.75
      },
      {
        bodyShape: '모래시계형',
        description: '가슴과 골반 라인의 볼륨이 균형 있고 허리선이 쏙 들어간 모래시계형 체형입니다. 실루엣을 자연스럽게 살려주는 타이트하거나 크롭 형태의 웨어러블 핏이 최고입니다.',
        recommendations: '랩 원피스, 허리 강조 셔츠, 타이트 핏 크롭 탑, 펜슬 스커트',
        image: './images/hourglass.png',
        waistRatio: 0.65
      },
      {
        bodyShape: 'O형 (둥근형)',
        description: '복부 주변에 볼륨감이 있고 상대적으로 다리가 가는 둥근형(애플) 체형입니다. 상체는 V넥이나 세로 스트라이프 등으로 시선을 분산시키고, 얇은 다리를 강조하는 스타일링이 좋습니다.',
        recommendations: 'V넥 튜닉, 제국선(엠파이어) 원피스, 스트레이트 슬림 팬츠, 롱 가디건',
        image: './images/round.png',
        waistRatio: 1.05
      }
    ];

    const selectedShape = shapes[Math.floor(Math.random() * shapes.length)];
    const simulatedWaistWidth = (shoulderWidth + hipWidth) / 2 * selectedShape.waistRatio;

    const result = {
      bodyShape: selectedShape.bodyShape,
      description: selectedShape.description,
      recommendations: selectedShape.recommendations,
      imageUrl: selectedShape.image,
      measurements: {
        shoulder: shoulderWidth.toFixed(1),
        waist: simulatedWaistWidth.toFixed(1),
        hip: hipWidth.toFixed(1),
      }
    };

    setAnalysisResult(result);
    setAnalyzing(false);

    // Save to LocalStorage and update App Profile state
    const updatedProfile = {
      ...profile,
      bodyShape: bodyShape,
      bodyDetails: result
    };
    localStorage.setItem('user_profile', JSON.stringify(updatedProfile));
    
    if (onUpdateProfile) {
      onUpdateProfile(updatedProfile);
    }
  };

  const drawSkeleton = (results) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!results.poseLandmarks) return;

    const connections = [
      [11, 12], [11, 23], [12, 24], [23, 24],
      [11, 13], [13, 15], [12, 14], [14, 16],
      [23, 25], [25, 27], [24, 26], [26, 28],
    ];

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;

    connections.forEach(([startIdx, endIdx]) => {
      const start = results.poseLandmarks[startIdx];
      const end = results.poseLandmarks[endIdx];
      
      if (start && end && start.visibility > 0.5 && end.visibility > 0.5) {
        ctx.beginPath();
        ctx.moveTo(start.x * canvas.width, start.y * canvas.height);
        ctx.lineTo(end.x * canvas.width, end.y * canvas.height);
        ctx.stroke();
      }
    });

    ctx.fillStyle = '#06b6d4';
    results.poseLandmarks.forEach((landmark) => {
      if (landmark.visibility > 0.5) {
        ctx.beginPath();
        ctx.arc(landmark.x * canvas.width, landmark.y * canvas.height, 5, 0, 2 * Math.PI);
        ctx.fill();
      }
    });
  };

  return (
    <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>🤖 AI 사진 체형 분석</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
          정면 전신 사진을 업로드하여 체형을 분석하고 스타일을 추천받아보세요.
        </p>
      </div>

      {errorMessage && (
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '12px', padding: '16px', color: 'var(--text-primary)', marginBottom: '20px', fontSize: '14px' }}>
          ⚠️ {errorMessage}
        </div>
      )}

      {!analysisResult ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="scanner-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            {imageSrc ? (
              <>
                <img 
                  ref={imageRef} 
                  src={imageSrc} 
                  alt="User" 
                  style={{ display: 'none' }} 
                  onLoad={handleImageLoad} 
                />
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${imageSrc})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', opacity: 0.5 }}></div>
                <canvas ref={canvasRef} width="640" height="480" className="scanner-canvas" style={{ position: 'relative', zIndex: 2 }}></canvas>
                {analyzing && <div className="scan-beam" style={{ zIndex: 3 }}></div>}
              </>
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                <span style={{ fontSize: '64px', marginBottom: '16px' }}>📸</span>
                <span>사진을 업로드해주세요</span>
              </div>
            )}
          </div>

          <div style={{ marginTop: '24px', display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
            <label className="btn" style={{ cursor: 'pointer', textAlign: 'center' }}>
              사진 업로드 📁
              <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </label>
            {analyzing && <span style={{ padding: '12px', color: 'var(--accent-cyan)' }}>분석 중입니다...</span>}
          </div>
        </div>
      ) : (
        /* Results Screen */
        <div>
          <div style={{ textAlign: 'center', padding: '20px 0', borderBottom: '1px solid var(--card-border)', marginBottom: '24px' }}>
            <span style={{ fontSize: '48px' }}>🔬</span>
            <h3 style={{ fontSize: '26px', fontWeight: '800', margin: '16px 0 8px 0' }}>분석 결과: {analysisResult.bodyShape}</h3>
          </div>

          <div className="glass-card" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>📝 체형 특징 및 코디 팁</h3>
            
            <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>
                  {analysisResult.description}
                </p>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '16px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--accent-cyan)', display: 'block', marginBottom: '8px' }}>💡 추천 아이템</span>
                  <span style={{ color: 'white', fontWeight: '500' }}>{analysisResult.recommendations}</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="btn" onClick={() => { setAnalysisResult(null); setImageSrc(null); }}>다시 측정하기 🔄</button>
          </div>
        </div>
      )}
    </div>
  );
}
