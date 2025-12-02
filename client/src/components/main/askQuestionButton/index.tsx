import { Add } from '@mui/icons-material';
import { Fab } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * AskQuestionButton component that renders a button for navigating to the
 * "New Question" page. When clicked, it redirects the user to the page
 * where they can ask a new question.
 */
const AskQuestionButton = () => {
  const navigate = useNavigate();

  /**
   * Function to handle navigation to the "New Question" page.
   */
  const handleNewQuestion = () => {
    navigate('/new/question');
  };

  return (
    <>
      <Fab
        className='add_question'
        color='primary'
        aria-label='add'
        onClick={() => {
          handleNewQuestion();
        }}
        sx={{
          'backgroundColor': 'var(--button-background)',
          'marginRight': '24px',
          '&:hover': {
            backgroundColor: 'var(--button-hover)',
          },
          '&:active': {
            backgroundColor: 'var(--button-hover)',
          },
        }}>
        <Add />
      </Fab>
    </>
  );
};

export default AskQuestionButton;
