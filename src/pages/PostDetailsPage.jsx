import React from 'react';
import { useNavigate } from 'react-router-dom';
import mohamedAhmed from '../assets/mohamed-ahmed.svg';
import tarekNour from "../assets/tarek-nour.svg";
import mostafaMahmoud from "../assets/mostafa-mahmoud.svg";
import seifElDin from "../assets/seif-el-din.svg";
import omarKhaled from "../assets/omar-khaled.svg";
import karimAdel from "../assets/karim-adel.svg";
import youssefMansour from "../assets/youssef-mansour.svg";
import './PostDetailsPage.css';

const ThumbsUp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
  </svg>
);

const ThumbsDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path>
  </svg>
);

const Heart = () => (
  <span style={{ color: "red", fontSize: "12px", marginLeft: "6px", marginRight: "4px" }}>❤️</span>
);

const ChevronSort = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
  </svg>
);

const Paperclip = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
  </svg>
);

const Send = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

export default function PostDetailsPage() {
  const navigate = useNavigate();
  const close = () => navigate('/home');

  return (
    <div className="page postDetailsPage">
      <div className="postDetailsOverlay" onClick={close}>
        <div className="iosStatusBarPlaceholder"></div>
      </div>
      <div className="postDetailsModal">
        <div className="postDetailsDragHandle" onClick={close}></div>

        <div className="postDetailsScroll">
          <section className="postLikesSection">
            <h2 className="postDetailsH2">Likes</h2>
            <div className="postLikesAvatars">
              <div className="likeAvatarWrapper">
                <img src={mohamedAhmed} alt="User 1" className="likeAvatar" />
                <div className="statusDot dotGreen"></div>
              </div>
              <div className="likeAvatarWrapper">
                <img src={karimAdel} alt="User 2" className="likeAvatar" />
                <div className="statusDot dotRed"></div>
              </div>
              <div className="likeAvatarWrapper">
                <img src={tarekNour} alt="User 3" className="likeAvatar" />
                <div className="statusDot dotGreen"></div>
              </div>
              <div className="likeAvatarWrapper">
                <img src={youssefMansour} alt="User 4" className="likeAvatar" />
                <div className="statusDot dotRed"></div>
              </div>
              <div className="likeAvatarWrapper">
                <img src={omarKhaled} alt="User 5" className="likeAvatar" />
                <div className="statusDot dotRed"></div>
              </div>
              <div className="likeAvatarWrapper">
                <img src={seifElDin} alt="User 6" className="likeAvatar" />
                <div className="statusDot dotGreen"></div>
              </div>
            </div>
          </section>

          <section className="postCommentsSection">
            <div className="postCommentsHeader">
              <h2 className="postDetailsH2">Comments</h2>
              <div className="postCommentsSort">
                <span>Most Recent</span>
                <ChevronSort />
              </div>
            </div>

            <div className="postCommentsList">
              <div className="commentItem">
                <img src={mostafaMahmoud} alt="Mostafa Mahmoud" className="commentAvatar" />
                <div className="commentContent">
                  <h4 className="commentUser">Mostafa Mahmoud <span className="commentTime">• 1h</span></h4>
                  <p className="commentText">Finally, a guide that addresses the death of traditional passwords. Solid read, Tarek!</p>
                  <div className="commentFooter">
                    <span className="commentReply">Reply</span>
                    <Heart /><span className="commentLikesCount">3</span>
                    <div className="commentActions">
                      <ThumbsUp />
                      <ThumbsDown />
                    </div>
                  </div>
                </div>
              </div>

              <div className="commentItem">
                <img src={youssefMansour} alt="Youssef Mansour" className="commentAvatar" />
                <div className="commentContent">
                  <h4 className="commentUser">Youssef Mansour <span className="commentTime">• 4h</span></h4>
                  <p className="commentText">Great insights on shielding data from AI scrapers! This is becoming so <span className="commentSeeMore">see more...</span></p>
                  <div className="commentFooter">
                    <span className="commentReply">Reply</span>
                    <div className="commentActions">
                      <ThumbsUp />
                      <ThumbsDown />
                    </div>
                  </div>
                </div>
              </div>

              <div className="commentItem">
                <img src={omarKhaled} alt="Omar Khaled" className="commentAvatar" />
                <div className="commentContent">
                  <h4 className="commentUser">Omar Khaled <span className="commentTime">• 6h</span></h4>
                  <p className="commentText">Short, punchy, and super relevant. Digital identity is definitely the new frontline.</p>
                  <div className="commentFooter">
                    <span className="commentReply">Reply</span>
                    <div className="commentActions">
                      <ThumbsUp />
                      <ThumbsDown />
                    </div>
                  </div>
                </div>
              </div>

              <div className="commentItem">
                <img src={seifElDin} alt="Seif El-Din" className="commentAvatar" />
                <div className="commentContent">
                  <h4 className="commentUser">Seif El-Din <span className="commentTime">• 13h</span></h4>
                  <p className="commentText">Quantum computing and deepfakes are terrifying, thanks for the practical tips!</p>
                  <div className="commentFooter">
                    <span className="commentReply">Reply</span>
                    <div className="commentActions">
                      <ThumbsUp />
                      <ThumbsDown />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="postDetailsInputWrapper">
          <div className="postDetailsInputArea">
            <button className="postInputCircleBtn"><Paperclip /></button>
            <div className="postInputField">
              <input type="text" placeholder="Type A Comment" />
            </div>
            <button className="postInputCircleBtn"><Send /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
