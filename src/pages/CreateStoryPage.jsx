import React from 'react';
import { useNavigate } from 'react-router-dom';
import storyIconOne from '../assets/story-icon-one.svg';
import storyIconTwo from '../assets/story-icon-two.svg';
import storyIconThree from '../assets/story-icon-three.svg';
import { useLanguage } from '../languageContext';
import './CreateStoryPage.css';

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#FFFFFF"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function CreateStoryPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page createStoryPage">
      <header className="createStoryHeader">
        <button className="createStoryBtn" type="button" onClick={() => navigate('/home')}>
          <CloseIcon />
        </button>
        <div className="createStoryActions">
          <button className="createStoryBtn" type="button" aria-label="Drawing">
            <img src={storyIconOne} alt="" className="createStoryActionIcon" />
          </button>
          <button className="createStoryBtn" type="button" aria-label="Text">
            <img src={storyIconTwo} alt="" className="createStoryActionIcon" />
          </button>
          <button className="createStoryBtn" type="button" aria-label="Stickers">
            <img src={storyIconThree} alt="" className="createStoryActionIcon" />
          </button>
        </div>
      </header>

      <div className="createStoryContent">
        <p className="createStoryText">
          {t('createStory.hint')}
          <br />
          {t('createStory.hintLine2')}
        </p>
      </div>

      <div className="createStoryFooter">
        <button className="createStorySubmitBtn" type="button">
          {t('createStory.share')}
        </button>
      </div>
    </div>
  );
}
