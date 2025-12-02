import React from 'react';
import { Button, TextField } from '@mui/material';
import useNewQuestion from '../../../hooks/useNewQuestion';
import Form from '../baseComponents/form';
import './index.css';
import MarkdownPreview from '../baseComponents/markdownPreview';

/**
 * NewQuestionPage component allows users to submit a new question with a title,
 * description, tags, and username.
 */
const NewQuestionPage = () => {
  const {
    title,
    setTitle,
    text,
    setText,
    tagNames,
    setTagNames,
    titleErr,
    textErr,
    tagErr,
    postQuestion,
  } = useNewQuestion();

  return (
    <div className='new_question_page_wrapper'>
      <h2 style={{ marginLeft: '21.5%' }}>New Question</h2>
      <Form>
        <TextField
          label='Question Title'
          helperText='Limit title to 100 characters or less'
          value={title}
          onChange={e => setTitle(e.target.value)}
          error={!!titleErr}
          fullWidth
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
        <TextField
          label='Question Text'
          helperText='Add details'
          value={text}
          onChange={e => setText(e.target.value)}
          error={!!textErr}
          fullWidth
          multiline
          rows={4}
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
        <div className='markdown-preview-container' style={{ color: 'var(--text-color)' }}>
          <h3>Preview</h3>
          <MarkdownPreview text={text} />
        </div>
        <TextField
          label='Tags'
          helperText='Add keywords separated by whitespace'
          value={tagNames}
          onChange={e => setTagNames(e.target.value)}
          error={!!tagErr}
          fullWidth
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
        <div className='btn_indicator_container'>
          <Button
            className='form_postBtn'
            variant='contained'
            onClick={() => {
              postQuestion();
            }}>
            Post Question
          </Button>
          <div className='mandatory_indicator'>* indicates mandatory fields</div>
        </div>
      </Form>
    </div>
  );
};

export default NewQuestionPage;
