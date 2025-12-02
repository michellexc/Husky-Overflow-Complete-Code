import React, { useState } from 'react';
import { Button, Divider, TextField } from '@mui/material';
import { Send } from '@mui/icons-material';
import { getMetaData } from '../../../tool';
import { Comment, DatabaseComment } from '../../../types/types';
import './index.css';
import useUserContext from '../../../hooks/useUserContext';

/**
 * Interface representing the props for the Comment Section component.
 *
 * - comments - list of the comment components
 * - handleAddComment - a function that handles adding a new comment, taking a Comment object as an argument
 */
interface CommentSectionProps {
  comments: DatabaseComment[];
  handleAddComment: (comment: Comment) => void;
}

/**
 * CommentSection component shows the users all the comments and allows the users add more comments.
 *
 * @param comments: an array of Comment objects
 * @param handleAddComment: function to handle the addition of a new comment
 */
const CommentSection = ({ comments, handleAddComment }: CommentSectionProps) => {
  const { user } = useUserContext();
  const [text, setText] = useState<string>('');
  const [textErr, setTextErr] = useState<string>('');
  const [showComments, setShowComments] = useState<boolean>(false);

  /**
   * Function to handle the addition of a new comment.
   */
  const handleAddCommentClick = () => {
    if (text.trim() === '' || user.username.trim() === '') {
      setTextErr(text.trim() === '' ? 'Comment text cannot be empty' : '');
      return;
    }

    const newComment: Comment = {
      text,
      commentBy: user.username,
      commentDateTime: new Date(),
    };

    handleAddComment(newComment);
    setText('');
    setTextErr('');
  };

  return (
    <div className='comment-section'>
      <button className='toggle-button' onClick={() => setShowComments(!showComments)}>
        {showComments ? 'Hide Comments' : 'Show Comments'}
      </button>

      {showComments && (
        <div className='comments-container'>
          <ul className='comments-list'>
            {comments.length > 0 ? (
              comments.map(comment => (
                <React.Fragment key={String(comment._id)}>
                  <li className='comment-item'>
                    <p className='comment-text'>{comment.text}</p>
                    <small className='comment-meta'>
                      {comment.commentBy}, {getMetaData(new Date(comment.commentDateTime))}
                    </small>
                  </li>
                  <Divider variant='inset' component='li' />
                </React.Fragment>
              ))
            ) : (
              <p className='no-comments'>No comments yet.</p>
            )}
          </ul>

          <div className='add-comment'>
            <div className='input-row'>
              <TextField
                label='Comment'
                value={text}
                onChange={e => setText(e.target.value)}
                className='comment-textarea'
                fullWidth
                multiline
                rows={1}
                margin='normal'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'var(--border-color)',
                    },
                    '&:hover fieldset': {
                      borderColor: 'var(--border-color)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'var(--border-color)',
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: 'var(--text-color)',
                  },
                  '& .MuiInputBase-input': {
                    color: 'var(--text-color)',
                  },
                  '& .MuiFormHelperText-root': {
                    color: 'gray',
                  },
                }}
              />
              <Button
                className='add-comment-button'
                startIcon={<Send sx={{ fontSize: 40 }} />}
                onClick={handleAddCommentClick}
                variant='contained'></Button>
            </div>
            {textErr && <small className='error'>{textErr}</small>}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
