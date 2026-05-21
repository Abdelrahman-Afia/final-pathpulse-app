import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

import tarekNour from '../assets/tarek-nour.svg';
import karimAdel from '../assets/karim-adel.svg';
import omarKhaled from '../assets/omar-khaled.svg';
import seifElDin from '../assets/seif-el-din.svg';
import youssefMansour from '../assets/youssef-mansour.svg';
import mostafaMahmoud from '../assets/mostafa-mahmoud.svg';
import ahmedAli from '../assets/ahmed-ali.svg';
import mohamedAhmed from '../assets/mohamed-ahmed.svg';
import { useLanguage } from '../languageContext';
import './FriendsPage.css';

const suggestedUsers = [
  { id: 1, name: 'Tarek Nour', followers: '1,256 followers', image: tarekNour },
  { id: 2, name: 'Karim Adel', followers: '1,256 followers', image: karimAdel },
  {
    id: 3,
    name: 'Omar Khaled',
    followers: '1,256 followers',
    image: omarKhaled,
  },
  {
    id: 4,
    name: 'Seif El-Din',
    followers: '1,256 followers',
    image: seifElDin,
  },
  {
    id: 5,
    name: 'Youssef Mansour',
    followers: '1,256 followers',
    image: youssefMansour,
  },
  {
    id: 6,
    name: 'Mostafa Mahmoud',
    followers: '1,256 followers',
    image: mostafaMahmoud,
  },
  { id: 7, name: 'Ahmed Ali', followers: '1,256 followers', image: ahmedAli },
  {
    id: 8,
    name: 'Mohamed Ahmed',
    followers: '1,256 followers',
    image: mohamedAhmed,
  },
];

export default function FriendsPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page pageFriends">
      <div className="friendsScroll">
        <div className="friendsContent">
          <div className="friendsList">
            {suggestedUsers.map((user) => (
              <div
                className="userCard"
                key={user.id}
                onClick={() => navigate('/profile')}
                style={{ cursor: 'pointer' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate('/profile');
                }}
                role="button"
                tabIndex={0}
              >
                <img src={user.image} alt={user.name} className="userCardImg" />
                <div className="userCardInfo">
                  <h4 className="userCardTitle">{user.name}</h4>
                  <p className="userCardSubtitle">{user.followers}</p>
                </div>
                <button className="userCardBtn" type="button">
                  {t('friends.follow')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
