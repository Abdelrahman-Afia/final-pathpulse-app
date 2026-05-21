import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash2Page.css';

export default function Splash2Page() {
  const navigate = useNavigate();
  const doneRef = useRef(false);

  useEffect(() => {
    const id = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        navigate('/login', { replace: true });
      }
    }, 650);
    return () => clearTimeout(id);
  }, [navigate]);

  return (
    <div className="page pageSplash2">
      <div className="splash2Body" />
    </div>
  );
}
