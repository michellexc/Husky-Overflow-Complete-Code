import './index.css';
import React from 'react';
import { Button, TextField } from '@mui/material';
import Form from '../baseComponents/form';
import useAnswerForm from '../../../hooks/useAnswerForm';
import MarkdownPreview from '../baseComponents/markdownPreview';

/**
 * NewAnswerPage component allows users to submit an answer to a specific question.
 */
const NewAnswerPage = () => {
  const { text, textErr, setText, postAnswer } = useAnswerForm();

  return (
    <div className='new_answer_page_wrapper'>
      <h2 style={{ marginLeft: '21.5%' }}>New Answer</h2>
      <Form>
        <TextField
          label='Answer Text'
          helperText='Add details to your answer'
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
        <div className='markdown-preview-container'>
          <h3>Preview</h3>
          <MarkdownPreview text={text} />
        </div>
        <br />
        <div className='btn_indicator_container'>
          <Button className='form_postBtn' variant='contained' onClick={postAnswer}>
            Post Answer
          </Button>
          <div className='mandatory_indicator'>* indicates mandatory fields</div>
        </div>
      </Form>
    </div>
  );
};

export default NewAnswerPage;
