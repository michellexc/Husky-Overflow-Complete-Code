import './index.css';
import { Button, TextField } from '@mui/material';
import useMessagingPage from '../../../hooks/useMessagingPage';
import MessageCard from '../messageCard';

/**
 * Represents the MessagingPage component which displays the public chat room.
 * and provides functionality to send and receive messages.
 */
const MessagingPage = () => {
  const { messages, newMessage, setNewMessage, handleSendMessage, error } = useMessagingPage();

  return (
    <div className='chat_page_wrapper'>
      <div className='chat-room'>
        <div className='chat-header'>
          <h2>Global Chat Room</h2>
        </div>
        <div className='chat-messages'>
          {messages.map(message => (
            <MessageCard key={String(message._id)} message={message} />
          ))}
        </div>
        <div className='message-input'>
          <TextField
            className='message-textbox'
            placeholder='Type your message here'
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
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
          <div className='message-actions'>
            <Button variant='contained' className='send-button' onClick={handleSendMessage}>
              Send
            </Button>
            {error && <span className='error-message'>{error}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagingPage;
