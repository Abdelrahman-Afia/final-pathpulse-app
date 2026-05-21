import { useNavigate } from 'react-router-dom';
import tarekNour from '../assets/tarek-nour.svg';
import callIcon from '../assets/call-icon.svg';
import videoCallIcon from '../assets/video-call-icon.svg';
import attachDmIcon from '../assets/attach-dm-icon.svg';
import { useLanguage } from '../languageContext';
import './TarekChatPage.css';

const messages = [
  {
    id: 1,
    type: 'received',
    text: "Hey there! Are we still on for the study session this afternoon? I've managed to compile most of the research notes from the last lecture.",
  },
  {
    id: 2,
    type: 'sent',
    text: 'Absolutely! I was just about to message you. The notes would be super helpful.',
  },
  {
    id: 3,
    type: 'sent',
    text: "Great! Let's meet at the campus library around 3 PM? I'll be in the quiet zone on the third floor.",
  },
  {
    id: 4,
    type: 'received',
    text: 'Perfect. See you then! 👋',
  },
];

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="#004e98"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 2L11 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 2L15 22L11 13L2 9L22 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TarekChatPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page pageTarekChat">
      <header className="chatHeader">
        <button
          type="button"
          className="chatBackBtn"
          aria-label={t('aria.back')}
          onClick={() => navigate('/messages')}
        >
          <BackIcon />
        </button>

        <img src={tarekNour} alt="Tarek Nour" className="chatHeaderAvatar" />

        <div className="chatHeaderMeta">
          <h2 className="chatHeaderName">Tarek Nour</h2>
          <p className="chatOnline">
            <span className="chatOnlineDot" />
            {t('chat.online')}
          </p>
        </div>

        <div className="chatHeaderActions">
          <button type="button" className="chatIconBtn" aria-label={t('aria.call')}>
            <img src={callIcon} alt="" aria-hidden="true" />
          </button>
          <button type="button" className="chatIconBtn" aria-label={t('aria.videoCall')}>
            <img src={videoCallIcon} alt="" aria-hidden="true" />
          </button>
        </div>
      </header>

      <section className="chatFeed">
        <div className="chatDayBadge">TODAY</div>

        {messages.map((message) =>
          message.type === 'received' ? (
            <div className="chatRow chatRowReceived" key={message.id}>
              <img src={tarekNour} alt="" aria-hidden="true" className="chatBubbleAvatar" />
              <div className="chatBubble chatBubbleReceived">{message.text}</div>
            </div>
          ) : (
            <div className="chatRow chatRowSent" key={message.id}>
              <div className="chatBubble chatBubbleSent">{message.text}</div>
            </div>
          ),
        )}
      </section>

      <footer className="chatComposer">
        <button type="button" className="chatComposerCircleBtn" aria-label={t('aria.attach')}>
          <img src={attachDmIcon} alt="" aria-hidden="true" className="chatAttachIcon" />
        </button>
        <label className="chatInputWrap">
          <input type="text" placeholder={t('chat.placeholder')} readOnly />
        </label>
        <button type="button" className="chatComposerCircleBtn" aria-label={t('aria.send')}>
          <SendIcon />
        </button>
      </footer>
    </div>
  );
}
