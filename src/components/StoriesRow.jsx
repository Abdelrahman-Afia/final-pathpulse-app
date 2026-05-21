import story1Img from '../assets/story1-img.png';
import story2Img from '../assets/story2-img.png';
import story3Img from '../assets/story3-img.png';
import story4Img from '../assets/story4-img.png';
import './StoriesRow.css';

const stories = [
  { id: 1, name: "Share Story", isAdd: true },
  { id: 2, name: "Omar", image: story1Img },
  { id: 3, name: "Karim", image: story2Img },
  { id: 4, name: "Tarek", image: story3Img },
  { id: 5, name: "Ahmed", image: story4Img },
];

export default function StoriesRow({ onAddStory }) {
  return (
    <div className="storiesContainer">
      {stories.map((story) => (
        <div key={story.id} className="storyItem">
          {story.isAdd ? (
            <div className="storyAdd" onClick={onAddStory} style={{ cursor: "pointer" }}>
              <div className="storyAddIcon">+</div>
            </div>
          ) : (
            <img src={story.image} alt={story.name} className="storyImage" />
          )}
          <p className="storyText">{story.name}</p>
        </div>
      ))}
    </div>
  );
}
