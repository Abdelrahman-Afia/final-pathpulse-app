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
import './MessagesPage.css';

const chatPreviews = [
  { id: 1, name: 'Tarek Nour', message: 'Perfect. See you then! 👋', time: 'Just Now', image: tarekNour },
  { id: 2, name: 'Karim Adel', message: 'Thanks for your compliment...', time: '01:55 pm', image: karimAdel },
  { id: 3, name: 'Omar Khaled', message: 'hi! are you there brother', time: '12:35 pm', image: omarKhaled },
  { id: 4, name: 'Seif El-Din', message: "Did you do that. It's urgent.", time: '11:20 am', image: seifElDin },
  { id: 5, name: 'Youssef Mansour', message: 'How are you?', time: '10:31 am', image: youssefMansour },
  { id: 6, name: 'Mostafa Mahmoud', message: 'Can you do the work now?', time: '09:50 am', image: mostafaMahmoud },
  { id: 7, name: 'Ahmed Ali', message: 'hi! are you there brother', time: '08:11 am', image: ahmedAli },
  { id: 8, name: 'Mohamed Ahmed', message: 'hi! are you there brother', time: '06:09 am', image: mohamedAhmed },
];

export default function MessagesPage() {
  const navigate = useNavigate();

  return (
    <div className="page pageMessages">
      <div className="messagesScroll">
        <div className="messagesContent">
          {chatPreviews.map((chat) => (
            <article
              className="messageCard"
              key={chat.id}
              onClick={() => {
                if (chat.name === 'Tarek Nour') navigate('/chat/tarek');
              }}
              style={{
                cursor: chat.name === 'Tarek Nour' ? 'pointer' : 'default',
              }}
            >
              <img src={chat.image} alt={chat.name} className="messageAvatar" />
              <div className="messageMain">
                <h3 className="messageName">{chat.name}</h3>
                <p className="messagePreview">{chat.message}</p>
              </div>
              <time className="messageTime">{chat.time}</time>
            </article>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
