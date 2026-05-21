import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import tarekNourBanner from '../assets/tarek-nour-banner.png';
import tarekNourImg from '../assets/tarek-nour.svg';
import firstpost from '../assets/firstpost.png';
import PostCard from '../components/PostCard';
import aboutMeIcon from '../assets/about-me.svg';
import workExperienceIcon from '../assets/work-experience.svg';
import { useLanguage } from '../languageContext';
import './ProfilePage.css';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('posts');

  const samplePost = {
    author: 'Tarek Nour',
    avatar: tarekNourImg,
    time: '08:39 am',
    excerpt:
      'With the rise of deepfakes and quantum computing, traditional passwords are dead. This guide covers biometric security,',
    image: firstpost,
    likes: '1,964',
    comments: 135,
  };

  return (
    <div className="page pageProfile">
      <div className="profileScroll">
        <div className="profileHeader">
          <img src={tarekNourBanner} alt="Profile Banner" className="profileBanner" />
          <button
            className="profileBackBtn"
            onClick={() => navigate('/friends')}
            type="button"
            aria-label={t('aria.back')}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="profileAvatarContainer">
            <img src={tarekNourImg} alt="Tarek Nour" className="profileAvatar" />
          </div>
        </div>

        <div className="profileInfo">
          <h2 className="profileName">Tarek Nour</h2>
          <p className="profileHandle">@_tareknour1</p>
          <p className="profileJob">Cyber Security Specialist</p>
          <button className="profileFollowBtn" type="button">
            {t('profile.follow')}
          </button>
        </div>

        <div className="profileStats">
          <div className="statBlock">
            <span className="statValue">50</span>
            <span className="statLabel">{t('myProfile.post')}</span>
          </div>
          <div className="statDivider" />
          <div className="statBlock">
            <span className="statValue">5K</span>
            <span className="statLabel">{t('myProfile.followers')}</span>
          </div>
          <div className="statDivider" />
          <div className="statBlock">
            <span className="statValue">12K</span>
            <span className="statLabel">{t('myProfile.following')}</span>
          </div>
        </div>

        <div className="profileTabs">
          <button
            className={`profileTabBtn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
            type="button"
          >
            {t('profile.posts')}
          </button>
          <button
            className={`profileTabBtn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
            type="button"
          >
            {t('profile.details')}
          </button>
        </div>

        <div className="profileFeed">
          {activeTab === 'posts' && (
            <PostCard
              {...samplePost}
              onCommentClick={() => navigate('/post-details')}
            />
          )}
          {activeTab === 'details' && (
            <div className="profileDetails">
              <div className="detailsCard">
                <div className="detailsHeader">
                  <img src={aboutMeIcon} alt="" aria-hidden="true" className="detailsIcon" />
                  <h3 className="detailsTitle">{t('profile.aboutMe')}</h3>
                </div>
                <p className="detailsBody">
                  A professional design engineer with a high creative mind.
                </p>
              </div>

              <div className="detailsCard">
                <div className="detailsHeader">
                  <img src={workExperienceIcon} alt="" aria-hidden="true" className="detailsIcon" />
                  <h3 className="detailsTitle">{t('profile.workExperience')}</h3>
                </div>
                <ul className="detailsList">
                  <li>Design Engineer @ SnapSitee</li>
                  <li>Design Engineer @ Tashkeel Studio</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
