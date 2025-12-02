import React from 'react';
import './index.css';
import { Button, Fab, Stack, TextField } from '@mui/material';
import { Add, Close, PersonAdd } from '@mui/icons-material';
import useDirectMessage from '../../../hooks/useDirectMessage';
import ChatsListCard from './chatsListCard';
import UsersListPage from '../usersListPage';
import MessageCard from '../messageCard';

/**
 * DirectMessage component renders a page for direct messaging between users.
 * It includes a list of users and a chat window to send and receive messages.
 */
const DirectMessage = () => {
  const {
    selectedChat,
    chatToCreate,
    chats,
    newMessage,
    setNewMessage,
    showCreatePanel,
    setShowCreatePanel,
    handleSendMessage,
    handleChatSelect,
    handleUserSelect,
    handleCreateChat,
    error,
  } = useDirectMessage();

  return (
    <div className='dm_page_wrapper'>
      <div className='create-panel'>
        <div>
          <Fab
            className='add_question'
            color='primary'
            aria-label='add'
            onClick={() => {
              setShowCreatePanel(prevState => !prevState);
            }}
            sx={{
              'backgroundColor': showCreatePanel
                ? 'var(--error-color)'
                : 'var(--button-background)',
              'marginRight': '24px',
              '&:hover': {
                backgroundColor: showCreatePanel
                  ? 'var(--error-hover-color)'
                  : 'var(--button-hover)',
              },
            }}>
            {showCreatePanel ? <Close /> : <Add />}
          </Fab>
        </div>
        {error && <div className='direct-message-error'>{error}</div>}
        {showCreatePanel && (
          <>
            <Fab
              variant='extended'
              color='primary'
              size='small'
              onClick={handleCreateChat}
              sx={{
                'backgroundColor': 'var(--button-background)',
                'marginTop': '20px',
                '&:hover': {
                  backgroundColor: 'var(--button-hover)',
                },
              }}>
              <PersonAdd sx={{ mr: 1 }} />
              Create chat with: {chatToCreate}
            </Fab>
            <UsersListPage handleUserSelect={handleUserSelect} />
          </>
        )}
      </div>
      <div className='direct-message-container'>
        <div className='chats-list'>
          <h3> Your Chats</h3>
          <Stack direction='column' spacing={1}>
            {chats.map(chat => (
              <ChatsListCard
                key={String(chat._id)}
                chat={chat}
                handleChatSelect={handleChatSelect}
                selectedChat={selectedChat}
              />
            ))}
          </Stack>
        </div>
        <div className='chat-container'>
          {selectedChat ? (
            <>
              <h2>
                <span style={{ fontWeight: 500 }}>Chat Participants: </span>
                {selectedChat.participants.join(', ')}
              </h2>
              <div className='chat-messages'>
                {selectedChat.messages.map(message => (
                  <MessageCard key={String(message._id)} message={message} />
                ))}
              </div>
              <div className='message-input'>
                <TextField
                  className='custom-input'
                  type='text'
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  placeholder='Type a message...'
                />
                <Button className='custom-button' onClick={handleSendMessage} variant='contained'>
                  Send
                </Button>
              </div>
            </>
          ) : (
            <h2>Select a user to start chatting</h2>
          )}
        </div>
      </div>
    </div>
  );
};

export default DirectMessage;
