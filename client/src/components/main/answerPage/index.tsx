import React from 'react';
import { ThumbDown, ThumbDownOutlined, ThumbUp, ThumbUpOutlined } from '@mui/icons-material';
import './index.css';
import ReactMarkdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';
import { Comment, PopulatedDatabaseAnswer } from '@fake-stack-overflow/shared';
import { Button, Divider } from '@mui/material';
import useAnswerPage from '../../../hooks/useAnswerPage';
import useUserContext from '../../../hooks/useUserContext';
import { upvoteQuestion, downvoteQuestion } from '../../../services/questionService';
import useVoteStatus from '../../../hooks/useVoteStatus';
import { getMetaData } from '../../../tool';
import UserSignature from '../userSignature';
import CommentSection from '../commentSection';
import AnswerView from './answer';

/**
 * AnswerPage component that displays the full content of a question along with its answers.
 * It also includes the functionality to vote, ask a new question, and post a new answer.
 */
const AnswerPage = () => {
  const { questionID, question, handleNewComment, handleNewAnswer } = useAnswerPage();
  const { user } = useUserContext();
  const { count, voted } = useVoteStatus({ question });
  const navigate = useNavigate();

  if (!question) {
    return null;
  }

  /**
   * Function to handle upvoting or downvoting a question.
   *
   * @param type - The type of vote, either 'upvote' or 'downvote'.
   */
  const handleVote = async (type: string) => {
    try {
      if (question._id) {
        if (type === 'upvote') {
          await upvoteQuestion(question._id, user.username);
        } else if (type === 'downvote') {
          await downvoteQuestion(question._id, user.username);
        }
      }
    } catch (error) {
      // Handle error
    }
  };

  // Set badge color based on user rank tier
  let badgeColor = '';
  if (user.rankTier === 'Bronze') {
    badgeColor = '#96551b';
  } else if (user.rankTier === 'Silver') {
    badgeColor = '#c0c0c0';
  } else if (user.rankTier === 'Gold') {
    badgeColor = '#ffbf00';
  }

  return (
    <div className='answer_page_wrapper'>
      <div className='a_container'>
        <div className='menu'>
          <div onClick={() => handleVote('upvote')}>
            {voted === 1 ? (
              <ThumbUp sx={{ cursor: 'pointer', fontSize: 40 }} />
            ) : (
              <ThumbUpOutlined sx={{ cursor: 'pointer', fontSize: 40 }} />
            )}
          </div>
          {count}
          <div onClick={() => handleVote('downvote')}>
            {voted === -1 ? (
              <ThumbDown sx={{ cursor: 'pointer', fontSize: 40 }} />
            ) : (
              <ThumbDownOutlined sx={{ cursor: 'pointer', fontSize: 40 }} />
            )}
          </div>
        </div>
        <div className='content'>
          <h3 style={{ fontWeight: 600 }}>{question.title}</h3>
          <div className='markdown-content'>
            <ReactMarkdown>{question.text}</ReactMarkdown>
          </div>
        </div>
        <div className='user_meta'>
          <span>asked {getMetaData(new Date(question.askDateTime))} </span>
          <div onClick={() => navigate(`/user/${question.askedBy}`)}>
            <span title='User Rank' className='dot' style={{ backgroundColor: badgeColor }}></span>{' '}
            <span className='author-username'>{question.askedBy}</span>
          </div>
          <div className='signature-container'>
            {question.authorSignature &&
              (question.authorSignature.signatureText ||
                question.authorSignature.signatureImage) && (
                <UserSignature
                  signatureText={question.authorSignature.signatureText}
                  signatureImage={question.authorSignature.signatureImage}
                />
              )}
          </div>
        </div>
        <div className='footer1'></div>
        <div className='show'></div>
        <div className='footer'></div>
        <div className='comments'>
          <CommentSection
            comments={question.comments}
            handleAddComment={comment => handleNewComment(comment, 'question', questionID)}
          />
        </div>
        <div className='answers'>
          <Divider variant='middle' />
          <br />
          <h3>{question.answers.length} Answers</h3>
          {question.answers.map((a: PopulatedDatabaseAnswer) => (
            <React.Fragment key={String(a._id)}>
              <AnswerView
                text={a.text}
                ansBy={a.ansBy}
                meta={getMetaData(new Date(a.ansDateTime))}
                comments={a.comments}
                handleAddComment={(comment: Comment) =>
                  handleNewComment(comment, 'answer', String(a._id))
                }
                authorSignature={a.authorSignature}
                badgeColor={badgeColor}
              />
              <Divider variant='inset' />
            </React.Fragment>
          ))}
        </div>
      </div>
      <Button
        className='bluebtn ansButton'
        variant='contained'
        onClick={() => {
          handleNewAnswer();
        }}>
        Answer Question
      </Button>
      <br />
      <br />
    </div>
  );
};

export default AnswerPage;
