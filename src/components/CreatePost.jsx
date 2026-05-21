import imageIcon from '../assets/image-icon.png';
import videoIcon from '../assets/video-icon.png';
import liveIcon from '../assets/live-icon.png';
import afiaImg from '../assets/afia-img.png';
import { useLanguage } from '../languageContext';
import './CreatePost.css';

export default function CreatePost({ onClick }) {
  const { t } = useLanguage();
  return (
    <div className="createPostCard" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="postCardHeader">
        <img src={afiaImg} className="postAvatarSm" alt="User" />
        <div className="postInputPlaceholder">{t('createPost.placeholder')}</div>
      </div>
      <div className="postCardDivider"></div>
      <div className="postCardActions">
        <button className="postCardBtn" type="button">
          <img src={imageIcon} alt="" />
          Image
        </button>
        <span className="postCardSeparator">|</span>
        <button className="postCardBtn" type="button">
          <img src={videoIcon} alt="Video" />
          Video
        </button>
        <span className="postCardSeparator">|</span>
        <button className="postCardBtn" type="button">
          <img src={liveIcon} alt="Live" />
          Live
        </button>
      </div>
    </div>
  );
}
