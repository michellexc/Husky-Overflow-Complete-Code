import React from 'react';
import './index.css';
import { ObjectId } from 'mongodb';
import Chip from '@mui/material/Chip';
import { PopulatedDatabaseChat } from '../../../../types/types';

/**
 * ChatsListCard component displays information about a chat and allows the user to select it.
 *
 * @param chat: The chat object containing details like participants and chat ID.
 * @param handleChatSelect: A function to handle the selection of a chat, receiving the chat's ID as an argument.
 */
const ChatsListCard = ({
  chat,
  handleChatSelect,
  selectedChat,
}: {
  chat: PopulatedDatabaseChat;
  handleChatSelect: (chatID: ObjectId | undefined) => void;
  selectedChat: PopulatedDatabaseChat | null;
}) => {
  const [selected, setSelected] = React.useState(false);

  return (
    <div>
      <Chip
        label={chat.participants.join(', ')}
        className='chat-chip'
        variant={selected ? 'filled' : 'outlined'}
        onClick={() => {
          handleChatSelect(chat._id);
          setSelected(selectedChat === chat || false);
        }}
      />
    </div>
  );
};

export default ChatsListCard;
