import React from 'react';
import { useNavigate } from 'react-router-dom';
import afiaImg from '../assets/afia-img.png';
import imageIcon from '../assets/image-icon.png';
import videoIcon from '../assets/video-icon.png';
import attachIcon from '../assets/attach-icon.svg';
import liveIcon from '../assets/live-icon.png';
import { useLanguage } from '../languageContext';
import './CreatePostPage.css';

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#333333"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#666666"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function CreatePostPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page createPostPage">
      <header className="createPostHeader">
        <div className="createPostHeaderLeft">
          <button
            className="createPostCloseBtn"
            type="button"
            onClick={() => navigate('/home')}
            aria-label={t('aria.back')}
          >
            <CloseIcon />
          </button>
          <h1 className="createPostTitle">{t('createPost.title')}</h1>
        </div>
        <button className="createPostSubmitBtn" type="button">
          {t('createPost.post')}
        </button>
      </header>

      <div className="createPostContext">
        <img src={afiaImg} alt="User Profile" className="createPostAvatar" />
        <button className="createPostPrivacyBtn" type="button">
          Public <ChevronDown />
        </button>
      </div>

      <div className="createPostInputContainer">
        <textarea
          className="createPostTextarea"
          placeholder={t('createPost.placeholder')}
          autoFocus
        />
      </div>

      <div className="createPostBottomSheet">
        <div className="bottomSheetHandle" />
        <ul className="bottomSheetList">
          <li className="bottomSheetItem">
            <img src={imageIcon} alt="" className="bottomSheetIcon" />
            <span className="bottomSheetLabel">Image</span>
          </li>
          <li className="bottomSheetItem">
            <img src={videoIcon} alt="Video" className="bottomSheetIcon" />
            <span className="bottomSheetLabel">Video</span>
          </li>
          <li className="bottomSheetItem">
            <img src={attachIcon} alt="File" className="bottomSheetIcon" />
            <span className="bottomSheetLabel">File</span>
          </li>
          <li className="bottomSheetItem bottomSheetItemLast">
            <img src={liveIcon} alt="Live" className="bottomSheetIcon" />
            <span className="bottomSheetLabel">Live</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
