import verticalDotsIcon from '../assets/vertical-dots.svg';
import shareIcon from '../assets/share-icon.svg';
import saveIcon from '../assets/save-icon.svg';
import likeIcon from '../assets/like-icon.svg';
import commentIcon from '../assets/comment-icon.svg';
import './PostCard.css';

export default function PostCard({
  author,
  avatar,
  time,
  excerpt,
  image,
  likes,
  comments,
  onCommentClick
}) {
  return (
    <div className="postCard">
      <div className="postCardHeaderSection">
        <img src={avatar} alt={author} className="postAvatar" />
        <div className="postHeaderContent">
          <h3 className="postAuthor">{author}</h3>
          <p className="postTimestamp">{time}</p>
        </div>
        <button className="postMenuBtn" type="button">
          <img src={verticalDotsIcon} alt="Menu" />
        </button>
      </div>

      <p className="postExcerpt">
        {excerpt}{" "}
        <button type="button" className="postSeeMore">
          see more...
        </button>
      </p>

      <img src={image} alt="Post content" className="postContentImage" />

      <div className="postInteractions">
        <div className="interactionsLeft">
          <button className="postInteractionBtn" type="button">
            <img src={likeIcon} alt="Like" /> {likes}
          </button>
          <button className="postInteractionBtn" type="button" onClick={onCommentClick}>
            <img src={commentIcon} alt="Comment" /> {comments}
          </button>
          <button className="postInteractionBtn" type="button">
            <img src={shareIcon} alt="Share" />
          </button>
        </div>
        <div className="interactionsRight">
          <button className="postInteractionBtn" type="button">
            <img src={saveIcon} alt="Save" />
          </button>
        </div>
      </div>
    </div>
  );
}
