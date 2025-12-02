import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import useHeader from '../../hooks/useHeader';
import './index.css';
import useUserContext from '../../hooks/useUserContext';
import useThemeContext from '../../hooks/useThemeContext'; // Import the custom hook for ThemeContext
import ThemeSwitch from './switch';

/**
 * Header component that renders the main title, a search bar, and user actions.
 * Includes a dropdown menu for theme and colorblind mode options.
 */
const Header = () => {
  const { val, handleInputChange, handleKeyDown, handleSignOut } = useHeader();
  const { user: currentUser } = useUserContext();
  const { theme, colorblindMode, setColorblindMode } = useThemeContext(); // Access theme and colorblind mode from ThemeContext
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false); // State to toggle the dropdown menu

  const handleModeChange = (
    mode: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high-contrast',
  ) => {
    setColorblindMode(mode); // Update the colorblind mode using ThemeContext
  };

  return (
    <div id='header' className='header'>
      <NavLink to='/home' id='logo'>
        {theme === 'dark' || colorblindMode === 'high-contrast' ? (
          <img
            id='logo_image'
            src='https://i.ibb.co/wNgpq9gT/huskylogo-white.png'
            alt='husky logo white'
          />
        ) : (
          <img
            id='logo_image'
            src='https://i.ibb.co/hRwMPmJN/huskylogo-black.png'
            alt='husky logo black'
          />
        )}
      </NavLink>
      <input
        className='searchBar'
        placeholder='Search ...'
        type='text'
        value={val}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
      />
      <Button onClick={handleSignOut} size='small' className='view-profile-button'>
        Log out
      </Button>
      <Button
        className='view-profile-button'
        size='small'
        onClick={() => navigate(`/user/${currentUser.username}`)}>
        View Profile
      </Button>

      {/* Dropdown Menu for Theme and Colorblind Options */}
      <div className='theme-menu'>
        <Button
          onMouseEnter={() => setMenuOpen(true)}
          onMouseLeave={() => {
            setMenuOpen(false);
          }}
          className='view-profile-button'
          size='small'>
          Theme Options
        </Button>
        {menuOpen && (
          <div
            className='theme-menu-dropdown'
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => {
              setMenuOpen(false);
            }}>
            <div className='theme-option' title='Switch theme mode toggle'>
              <ThemeSwitch />
            </div>
            <div className='colorblind-options'>
              <label className='colorblind-title' htmlFor='colorblind-mode-selector'>
                Colorblind Options:
              </label>
              <select
                id='colorblind-mode-selector'
                value={colorblindMode}
                onChange={e =>
                  handleModeChange(
                    e.target.value as
                      | 'normal'
                      | 'protanopia'
                      | 'deuteranopia'
                      | 'tritanopia'
                      | 'high-contrast',
                  )
                }
                className='colorblind-selector'>
                <option value='normal'>Normal</option>
                <option value='protanopia'>Protanopia</option>
                <option value='deuteranopia'>Deuteranopia</option>
                <option value='tritanopia'>Tritanopia</option>
                <option value='high-contrast'>High Contrast</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
