import React, { useState } from 'react';
import PostCard from '../components/PostCard';
import BottomNav from '../components/BottomNav';
import firstpostUser from '../assets/firstpost-user.png';
import firstpost from '../assets/firstpost.png';
import secondpostUser from '../assets/secondpost-user.png';
import secondpost from '../assets/secondpost.png';

import cyberSecurityImg from '../assets/cyber-security.png';
import softwareEngineeringImg from '../assets/software-engineering.png';
import aiImg from '../assets/artificial-intelligence.png';
import dataScienceImg from '../assets/data-science.png';
import cloudComputingImg from '../assets/cloud-computing.png';
import uiuxDesignImg from '../assets/uiux-design.png';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../languageContext';
import './CommunityPage.css';

const communityPosts = [
  {
    author: 'Tarek Nour | Cyber Security Circle',
    avatar: firstpostUser,
    time: '08:39 am',
    excerpt:
      'With the rise of deepfakes and quantum computing, traditional passwords are dead. This guide covers biometric security,',
    image: firstpost,
    likes: '1,964',
    comments: 135,
  },
  {
    author: 'Karim Adel | Cyber Security Circle',
    avatar: secondpostUser,
    time: '08:39 am',
    excerpt:
      'Sustainability meets innovation. We look at the latest biodegradable smart devices and home energy management systems that',
    image: secondpost,
    likes: '1,964',
    comments: 135,
  },
];

const discoverCommunities = [
  {
    id: 1,
    name: 'Cyber Security',
    members: '235,201 Members',
    image: cyberSecurityImg,
  },
  {
    id: 2,
    name: 'Software Engineering',
    members: '512,405 Members',
    image: softwareEngineeringImg,
  },
  {
    id: 3,
    name: 'Artificial Intelligence',
    members: '389,120 Members',
    image: aiImg,
  },
  {
    id: 4,
    name: 'Data Science',
    members: '245,600 Members',
    image: dataScienceImg,
  },
  {
    id: 5,
    name: 'Cloud Computing',
    members: '156,930 Members',
    image: cloudComputingImg,
  },
  {
    id: 6,
    name: 'UI/UX Design',
    members: '310,220 Members',
    image: uiuxDesignImg,
  },
];

export default function CommunityPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('circles');

  return (
    <div className="page pageCommunity">
      <div className="communityScroll">
        <div className="communityContent">
          <div className="communityFilterBar">
            <button
              className={`communityFilterBtn ${activeTab === 'circles' ? 'filterActive' : ''}`}
              onClick={() => setActiveTab('circles')}
              type="button"
            >
              {t('community.yourCircles')}
            </button>
            <button
              className={`communityFilterBtn ${activeTab === 'discover' ? 'filterActive' : ''}`}
              onClick={() => setActiveTab('discover')}
              type="button"
            >
              {t('community.discover')}
            </button>
          </div>

          {activeTab === 'discover' && (
            <div className="communitySearchWrapper">
              <div className="communitySearchBar">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0047AB"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input type="text" placeholder={t('community.searchPlaceholder')} />
              </div>
              <div className="communityDiscoverList">
                {discoverCommunities.map((community) => (
                  <div className="communityCard" key={community.id}>
                    <img
                      src={community.image}
                      alt={community.name}
                      className="communityCardImg"
                    />
                    <div className="communityCardInfo">
                      <h4 className="communityCardTitle">{community.name}</h4>
                      <p className="communityCardMembers">{community.members}</p>
                    </div>
                    <button className="communityCardBtn" type="button">
                      {t('community.join')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'circles' && (
            <section className="postsSection">
              {communityPosts.map((post, i) => (
                <PostCard
                  key={i}
                  {...post}
                  onCommentClick={() => navigate('/post-details')}
                />
              ))}
            </section>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
