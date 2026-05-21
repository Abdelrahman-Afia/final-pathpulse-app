import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import splashLogo from '../assets/splash-logo.png';
import { getSession } from '../authStorage';
import './SplashPage.css';

export default function SplashPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const session = getSession();
    if (session) {
      navigate('/home', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (getSession()) return;

    const start = Date.now();
    const duration = 2200;
    let frame;

    const tick = () => {
      const elapsed = Date.now() - start;
      const next = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(next);
      if (next >= 100) {
        if (!doneRef.current) {
          doneRef.current = true;
          navigate('/intro');
        }
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [navigate]);

  return (
    <div className="page pageSplash">
      <div className="splashBody">
        <img src={splashLogo} className="splashLogo" alt="PathPulse" />
        <div className="splashProgressTrack">
          <div className="splashProgressFill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
