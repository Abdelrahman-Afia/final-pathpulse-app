import { useNavigate } from 'react-router-dom';
import verticalDotsIcon from '../assets/vertical-dots.svg';
import mohamedAhmed from '../assets/mohamed-ahmed.svg';
import ahmedAli from '../assets/ahmed-ali.svg';
import mostafaMahmoud from '../assets/mostafa-mahmoud.svg';
import seifElDin from '../assets/seif-el-din.svg';
import omarKhaled from '../assets/omar-khaled.svg';
import { useLanguage } from '../languageContext';
import './NotificationsPage.css';

const BackChevron = () => (
  <svg
    width="11"
    height="18"
    viewBox="0 0 12 20"
    fill="none"
    stroke="#004e98"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 2L2 10l8 8" />
  </svg>
);

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page notificationsPage">
      <div className="notificationsContainer">
        <header className="notificationsHeader">
          <button
            className="notificationsBackBtn"
            type="button"
            onClick={() => navigate('/home')}
          >
            <BackChevron />
            <span>{t('notifications.title')}</span>
          </button>
          <button className="notificationsMenuBtn" type="button" aria-label={t('aria.menu')}>
            <img src={verticalDotsIcon} alt="" />
          </button>
        </header>

        <div className="notificationsScroll">
          <div className="notificationsSection">
            <h2 className="notificationsSectionTitle">{t('notifications.today')}</h2>

            <div className="notificationCard">
              <img src={mohamedAhmed} alt="Mohamed Ahmed" className="notifAvatar" />
              <div className="notifContent">
                <p className="notifText">
                  <span className="notifName">Mohamed Ahmed</span>{' '}
                  <span className="notifSeparator">|</span>{' '}
                  <span className="notifActionText">Followed You</span>
                </p>
                <p className="notifTime">32 minute ago</p>
                <button className="notifBtnPrimary" type="button">
                  {t('notifications.followBack')}
                </button>
              </div>
            </div>

            <div className="notificationCard">
              <img src={ahmedAli} alt="Ahmed Ali" className="notifAvatar" />
              <div className="notifContent">
                <p className="notifText">
                  <span className="notifName">Ahmed Ali</span>{' '}
                  <span className="notifSeparator">|</span>{' '}
                  <span className="notifActionText">Followed You</span>
                </p>
                <p className="notifTime">1 hour ago</p>
                <button className="notifBtnPrimary" type="button">
                  {t('notifications.followBack')}
                </button>
              </div>
            </div>
          </div>

          <div className="notificationsSection">
            <h2 className="notificationsSectionTitle">{t('notifications.yesterday')}</h2>

            <div className="notificationCard notifCardSimple">
              <img src={mostafaMahmoud} alt="Mostafa Mahmoud" className="notifAvatar" />
              <div className="notifContent">
                <p className="notifTextFull">
                  <span className="notifName">Mostafa Mahmoud</span> is attending in graphic Design
                  event that will hold on tomorrow on 3.30 pm on town hall.
                </p>
              </div>
            </div>

            <div className="notificationCard notifCardSimple">
              <img src={seifElDin} alt="Seif El-Din" className="notifAvatar" />
              <div className="notifContent">
                <p className="notifTextFull">
                  <span className="notifName">Seif El-Din</span> is attending in graphic Design event
                  that will hold on tomorrow on 3.30 pm on town hall.
                </p>
              </div>
            </div>

            <div className="notificationCard notifCardSimple">
              <img src={omarKhaled} alt="Omar Khaled" className="notifAvatar" />
              <div className="notifContent">
                <p className="notifTextFull">
                  <span className="notifName">Omar Khaled</span> is attending in graphic Design event
                  that will hold on tomorrow on 3.30 pm on town hall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
