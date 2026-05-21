import timeImg from '../assets/time.png';
import statusIconsImg from '../assets/status-Icons.png';
import homeLineImg from '../assets/home-line.png';
import './mobileChrome.css';

export function StatusBar() {
  return (
    <div className="mobileStatusBar">
      <img
        src={timeImg}
        className="mobileStatusTimeImg"
        alt="9:41"
      />
      <img
        src={statusIconsImg}
        className="mobileStatusIconsImg"
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}

export function HomeIndicator() {
  return (
    <div className="mobileHomeIndicatorWrap">
      <img
        src={homeLineImg}
        className="mobileHomeIndicatorImg"
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}
