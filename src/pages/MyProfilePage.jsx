import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import PostCard from '../components/PostCard';
import profileBanner from '../assets/abdelrahmanafia-banner.png';
import profileImg from '../assets/abdelrahmanafia-profile-img.png';
import settingsIcon from '../assets/settings-icon.svg';
import profilePost from '../assets/abdelrahmanafia-post.png';
import aboutMeIcon from '../assets/about-me.svg';
import workExperienceIcon from '../assets/work-experience.svg';
import { useLanguage } from '../languageContext';
import './MyProfilePage.css';

export default function MyProfilePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('posts');
  const samplePost = {
    author: 'Abdelrahman Afia',
    avatar: profileImg,
    time: '08:39 am',
    excerpt:
      'Corporations are shifting focus from "hustle culture" to "health culture." We discuss the benefits of meditation breaks, 4-day',
    image: profilePost,
    likes: '1,964',
    comments: 135,
  };

  return (
    <div className="page pageMyProfile">
      <div className="myProfileScroll">
        <div className="myProfileHeader">
          <img src={profileBanner} alt="Profile Banner" className="myProfileBanner" />
          <div className="myProfileAvatarContainer">
            <img src={profileImg} alt="Abdelrahman Afia" className="myProfileAvatar" />
          </div>
        </div>

        <div className="myProfileInfo">
          <h2 className="myProfileName">Abdelrahman Afia</h2>
          <p className="myProfileHandle">@_abdelrahmanafia</p>
          <p className="myProfileJob">Design Engineer</p>

          <div className="myProfileActionRow">
            <button
              className="myProfileEditBtn"
              type="button"
              onClick={() => navigate('/edit-profile')}
            >
              {t('myProfile.edit')}
            </button>
            <button
              className="myProfileSettingsBtn"
              type="button"
              aria-label={t('aria.settings')}
              onClick={() => navigate('/settings')}
            >
              <img src={settingsIcon} alt="" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="myProfileStats">
          <div className="myStatBlock">
            <span className="myStatValue">50</span>
            <span className="myStatLabel">{t('myProfile.post')}</span>
          </div>
          <div className="myStatDivider" />
          <div className="myStatBlock">
            <span className="myStatValue">5K</span>
            <span className="myStatLabel">{t('myProfile.followers')}</span>
          </div>
          <div className="myStatDivider" />
          <div className="myStatBlock">
            <span className="myStatValue">12K</span>
            <span className="myStatLabel">{t('myProfile.following')}</span>
          </div>
        </div>

        <div className="myProfileTabs">
          <button
            className={`myProfileTabBtn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
            type="button"
          >
            {t('profile.posts')}
          </button>
          <button
            className={`myProfileTabBtn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
            type="button"
          >
            {t('profile.details')}
          </button>
        </div>

        <div className="myProfileFeed">
          {activeTab === 'posts' ? (
            <PostCard {...samplePost} />
          ) : (
            <div className="myProfileDetails">
              <div className="myDetailsCard">
                <div className="myDetailsHeader">
                  <img src={aboutMeIcon} alt="" aria-hidden="true" className="myDetailsIcon" />
                  <h3 className="myDetailsTitle">{t('profile.aboutMe')}</h3>
                </div>
                <p className="myDetailsBody">
                  A professional design engineer with a high creative mind.
                </p>
              </div>
              <div className="myDetailsCard">
                <div className="myDetailsHeader">
                  <img src={workExperienceIcon} alt="" aria-hidden="true" className="myDetailsIcon" />
                  <h3 className="myDetailsTitle">{t('profile.workExperience')}</h3>
                </div>
                <ul className="myDetailsList">
                  <li>Design Engineer @ SnapSitee</li>
                  <li>Design Engineer @ Tashkeel Studio</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
