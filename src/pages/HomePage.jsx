import { useNavigate } from 'react-router-dom';
import pathpulseTopLogo from '../assets/pathpulse-topleft-logo.png';
import notificationIcon from '../assets/notification-icon.png';
import CreatePost from '../components/CreatePost';
import StoriesRow from '../components/StoriesRow';
import PostCard from '../components/PostCard';
import BottomNav from '../components/BottomNav';
import firstpostUser from '../assets/firstpost-user.png';
import firstpost from '../assets/firstpost.png';
import secondpostUser from '../assets/secondpost-user.png';
import secondpost from '../assets/secondpost.png';
import thirdpostUser from '../assets/thirdpost-user.png';
import thirdpost from '../assets/thirdpost.png';
import { useLanguage } from '../languageContext';
import './HomePage.css';

const posts = [
  {
    author: 'Tarek Nour',
    avatar: firstpostUser,
    time: '08:39 am',
    excerpt:
      'With the rise of deepfakes and quantum computing, traditional passwords are dead. This guide covers biometric security',
    image: firstpost,
    likes: 1964,
    comments: 135,
  },
  {
    author: 'Mohamed Ahmed',
    avatar: secondpostUser,
    time: '08:39 am',
    excerpt:
      'Sustainability meets innovation. We look at the latest biodegradable smart devices and home energy management systems that',
    image: secondpost,
    likes: 1964,
    comments: 135,
  },
  {
    author: 'Mostafa Mahmoud',
    avatar: thirdpostUser,
    time: '08:39 am',
    excerpt:
      'Decentralized Finance (DeFi) is removing the middlemen. We explain how you can lend, borrow, and earn interest without a traditional bank',
    image: thirdpost,
    likes: 1964,
    comments: 135,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page pageHome">
      <div className="homeContainer">
        <header className="homeHeaderSection">
          <img src={pathpulseTopLogo} className="homeLogo" alt="PathPulse" />
          <div className="homeHeaderActions">
            <button
              className="homeHeaderBtn"
              type="button"
              aria-label={t('aria.notifications')}
              onClick={() => navigate('/notifications')}
            >
              <img src={notificationIcon} alt="" />
            </button>
          </div>
        </header>

        <div className="homeScroll">
          <div className="homeContent">
            <CreatePost onClick={() => navigate('/create-post')} />
            <StoriesRow onAddStory={() => navigate('/create-story')} />
            <section className="postsSection">
              {posts.map((post) => (
                <PostCard
                  key={post.author}
                  {...post}
                  onCommentClick={() => navigate('/post-details')}
                />
              ))}
            </section>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
