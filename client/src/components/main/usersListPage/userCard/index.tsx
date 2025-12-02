import React from 'react';
import './index.css';
import { SafeDatabaseUser } from '../../../../types/types';

/**
 * Interface representing the props for the User component.
 *
 * user - The user object containing details about the user.
 * handleUserCardViewClickHandler - The function to handle the click event on the user card.
 */
interface UserProps {
  user: SafeDatabaseUser;
  handleUserCardViewClickHandler: (user: SafeDatabaseUser) => void;
}

/**
 * User component renders the details of a user including its username and dateJoined.
 * Clicking on the component triggers the handleUserPage function,
 * and clicking on a tag triggers the clickTag function.
 *
 * @param user - The user object containing user details.
 */
const UserCardView = (props: UserProps) => {
  const { user, handleUserCardViewClickHandler } = props;

  let rankImageUrl = '';
  if (user.rankTier === 'Bronze') {
    rankImageUrl = 'https://i.ibb.co/fzv9Yb76/Bronze-3-Rank.png';
  } else if (user.rankTier === 'Silver') {
    rankImageUrl = 'https://i.ibb.co/jv3XJLCC/Silver-3-Rank.png';
  } else if (user.rankTier === 'Gold') {
    rankImageUrl = 'https://i.ibb.co/1Yf8Y8qz/Gold-3-Rank.png';
  }

  return (
    <div className='user right_padding' onClick={() => handleUserCardViewClickHandler(user)}>
      <div className='user_mid'>
        <img
          src={rankImageUrl}
          alt={user.rankTier}
          className='rank-image'
          title={user.rankTier}
          style={{ width: '25px', height: '25px', marginRight: '5px', marginTop: '17px' }}
        />
        <span className='userUsername'>{user.username}</span>
      </div>
      <div className='userStats'>
        <div>joined {new Date(user.dateJoined).toUTCString()}</div>
      </div>
    </div>
  );
};

export default UserCardView;
