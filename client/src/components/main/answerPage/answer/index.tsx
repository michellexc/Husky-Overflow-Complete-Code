import React from 'react';
import ReactMarkdown from 'react-markdown';
import CommentSection from '../../commentSection';
import UserSignature from '../../userSignature';
import './index.css';
import { Comment, DatabaseComment } from '../../../../types/types';

/**
 * Interface representing the props for the AnswerView component.
 *
 * - text The content of the answer.
 * - ansBy The username of the user who wrote the answer.
 * - meta Additional metadata related to the answer.
 * - comments An array of comments associated with the answer.
 * - handleAddComment Callback function to handle adding a new comment.
 * - authorSignature The signature information of the answer's author.
 */
interface AnswerProps {
  text: string;
  ansBy: string;
  meta: string;
  comments: DatabaseComment[];
  handleAddComment: (comment: Comment) => void;
  authorSignature?: {
    signatureText?: string;
    signatureImage?: string;
  };
  badgeColor: string;
}

/**
 * AnswerView component that displays the content of an answer with the author's name and metadata.
 * The answer text is rendered as markdown, and a comment section is included.
 *
 * @param text The content of the answer.
 * @param ansBy The username of the answer's author.
 * @param meta Additional metadata related to the answer.
 * @param comments An array of comments associated with the answer.
 * @param handleAddComment Function to handle adding a new comment.
 * @param authorSignature The signature information of the answer's author.
 */
const AnswerView = ({
  text,
  ansBy,
  meta,
  comments,
  handleAddComment,
  authorSignature,
  badgeColor,
}: AnswerProps) => (
  <div className='a_container'>
    <div className='menu'></div>
    <div className='content'>
      <p>
        <ReactMarkdown>{text}</ReactMarkdown>
      </p>
    </div>
    <div className='user_meta'>
      <span>answered {meta} </span>
      <div>
        <span title='User Rank' className='dot' style={{ backgroundColor: badgeColor }}></span>{' '}
        <span className='author-username'>{ansBy}</span>
      </div>
      <div className='signature-container'>
        {authorSignature && (authorSignature.signatureText || authorSignature.signatureImage) && (
          <UserSignature
            signatureText={authorSignature.signatureText}
            signatureImage={authorSignature.signatureImage}
          />
        )}
      </div>
    </div>
    <div className='footer1'></div>
    <div className='show'></div>
    <div className='footer'></div>
    <div className='comments'>
      <CommentSection comments={comments} handleAddComment={comment => handleAddComment(comment)} />
    </div>
  </div>
);

export default AnswerView;
