import { useNavigate } from 'react-router-dom';
import profileBanner from '../assets/abdelrahmanafia-banner.png';
import profileImg from '../assets/abdelrahmanafia-profile-img.png';
import editIcon from '../assets/edit-icon.svg';
import { useLanguage } from '../languageContext';
import './EditProfilePage.css';

const fields = [
  { label: 'Name', value: 'Abdelrahman Afia' },
  { label: 'Username', value: '_abdelrahmanafia' },
  { label: 'Specialization', value: 'Design Engineer' },
  {
    label: 'About me',
    value: 'A professional design engineer with a high creative mind.',
    multiline: true,
  },
  {
    label: 'Work Experience',
    value: 'Design Engineer @ SnapSitee\nDesign Engineer @ Tashkeel Studio',
    multiline: true,
  },
];

function BackArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function EditProfilePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="page pageEditProfile">
      <div className="editProfileScroll">
        <header className="editProfileHeader">
          <img src={profileBanner} alt="Cover" className="editProfileBanner" />

          <div className="editProfileTopNav">
            <button
              className="editProfileBackBtn"
              type="button"
              aria-label={t('aria.back')}
              onClick={() => navigate('/my-profile')}
            >
              <BackArrowIcon />
            </button>
            <span className="editProfileCoverText">{t('editProfile.changeCover')}</span>
            <button className="editProfileSaveBtn" type="button">
              {t('editProfile.save')}
            </button>
          </div>

          <div className="editProfileAvatarWrap">
            <img src={profileImg} alt="Abdelrahman Afia" className="editProfileAvatar" />
            <button
              className="editProfileAvatarBadge"
              type="button"
              aria-label={t('editProfile.editPhoto')}
            >
              <img src={editIcon} alt="" aria-hidden="true" />
            </button>
          </div>
        </header>

        <section className="editProfileFields">
          {fields.map((field, index) => (
            <fieldset
              key={`${field.label}-${index}`}
              className={`editFieldset ${field.multiline ? 'editFieldsetMultiline' : ''}`}
            >
              <legend>{field.label}</legend>
              {field.multiline ? (
                <textarea value={field.value} readOnly rows={2} />
              ) : (
                <input value={field.value} readOnly />
              )}
            </fieldset>
          ))}
        </section>
      </div>
    </div>
  );
}
