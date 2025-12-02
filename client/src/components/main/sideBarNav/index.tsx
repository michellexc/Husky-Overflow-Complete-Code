import React, { useState } from 'react';
import './index.css';
import { NavLink, useLocation } from 'react-router-dom';
import {
  CompareArrows,
  Forum,
  Help,
  Language,
  Leaderboard,
  People,
  Tag,
  VideogameAsset,
} from '@mui/icons-material';

/**
 * The SideBarNav component has four menu items: "Questions", "Tags", "Messaging", and "Users".
 * It highlights the currently selected item based on the active page and
 * triggers corresponding functions when the menu items are clicked.
 */
const SideBarNav = () => {
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const location = useLocation();

  const isActiveOption = (path: string) =>
    location.pathname === path ? 'message-option-selected ' : '';

  return (
    <div id='sideBarNav' className='sideBarNav'>
      <NavLink
        to='/home'
        id='menu_questions'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}>
        <Help className='sidebar_icon' />
        Questions
      </NavLink>
      <NavLink
        to='/tags'
        id='menu_tag'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}>
        <Tag className='sidebar_icon' />
        Tags
      </NavLink>
      <NavLink
        to='/messaging'
        id='menu_messaging'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}
        onMouseEnter={() => setShowOptions(true)}
        onMouseLeave={() => setShowOptions(false)}>
        <Forum className='sidebar_icon' />
        Messaging
      </NavLink>
      {showOptions && (
        <div
          className='additional-options'
          onMouseEnter={() => setShowOptions(true)}
          onMouseLeave={() => setShowOptions(false)}>
          <NavLink
            to='/messaging'
            className={`menu_button message-options ${isActiveOption('/messaging')}`}>
            <Language className='sidebar_icon' />
            Global Messages
          </NavLink>
          <NavLink
            to='/messaging/direct-message'
            className={`menu_button message-options ${isActiveOption('/messaging/direct-message')}`}>
            <CompareArrows className='sidebar_icon' />
            Direct Messages
          </NavLink>
        </div>
      )}
      <NavLink
        to='/users'
        id='menu_users'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}>
        <People className='sidebar_icon' />
        Users
      </NavLink>
      <NavLink
        to='/games'
        id='menu_games'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}>
        <VideogameAsset className='sidebar_icon' />
        Games
      </NavLink>
      <NavLink
        to='/leaderboard'
        id='menu_leaderboard'
        className={({ isActive }) => `menu_button ${isActive ? 'menu_selected' : ''}`}>
        <Leaderboard className='sidebar_icon' />
        Leaderboard
      </NavLink>
    </div>
  );
};

export default SideBarNav;
