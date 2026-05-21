import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import homeIcon from '../assets/home-icon.png';
import communityIcon from '../assets/community-icon.png';
import communityPageIcon from '../assets/community-page-icon.png';
import friendrequestIcon from '../assets/friendrequest-icon.png';
import friendrequestPageIcon from '../assets/friendrequest-page-icon.png';
import dmIcon from '../assets/dm-icon.png';
import dmPageIcon from '../assets/dm-page-icon.png';
import afiaImg from '../assets/afia-img.png';
import { useLanguage } from '../languageContext';
import './BottomNav.css';

function tabFromPath(pathname) {
  if (
    pathname.startsWith('/my-profile') ||
    pathname.startsWith('/edit-profile') ||
    pathname.startsWith('/settings')
  ) {
    return 'profile';
  }
  if (pathname.startsWith('/community')) return 'community';
  if (pathname.startsWith('/friends')) return 'friends';
  if (pathname.startsWith('/messages') || pathname.startsWith('/chat')) {
    return 'messages';
  }
  if (pathname.startsWith('/home')) return 'home';
  return 'home';
}

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const activeTab = useMemo(() => tabFromPath(pathname), [pathname]);

  return (
    <nav className="bottomNavContainer">
      <div className="bottomNavPill">
        <button
          className={`navIconBtn ${activeTab === 'home' ? 'navActive' : ''}`}
          type="button"
          onClick={() => navigate('/home')}
        >
          <img src={homeIcon} alt={t('nav.home')} />
        </button>
        <button
          className={`navIconBtn ${activeTab === 'community' ? 'navActive' : ''}`}
          type="button"
          onClick={() => navigate('/community')}
        >
          <img
            src={activeTab === 'community' ? communityPageIcon : communityIcon}
            alt={t('nav.community')}
          />
        </button>
        <button
          className={`navIconBtn ${activeTab === 'friends' ? 'navActive' : ''}`}
          type="button"
          onClick={() => navigate('/friends')}
        >
          <img
            src={
              activeTab === 'friends' ? friendrequestPageIcon : friendrequestIcon
            }
            alt={t('nav.friends')}
          />
        </button>
        <button
          className={`navIconBtn ${activeTab === 'messages' ? 'navActive' : ''}`}
          type="button"
          onClick={() => navigate('/messages')}
        >
          <img
            src={activeTab === 'messages' ? dmPageIcon : dmIcon}
            alt={t('nav.messages')}
          />
        </button>
        <button
          className={`navIconBtn ${activeTab === 'profile' ? 'navActive' : ''}`}
          type="button"
          onClick={() => navigate('/my-profile')}
        >
          <img src={afiaImg} alt={t('nav.profile')} className="navProfilePic" />
        </button>
      </div>
    </nav>
  );
}
