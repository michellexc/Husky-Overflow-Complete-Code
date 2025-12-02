import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout';
import Login from './auth/login';
import { FakeSOSocket, SafeDatabaseUser } from '../types/types';
import LoginContext from '../contexts/LoginContext';
import UserContext from '../contexts/UserContext';
import ThemeContext, { ThemeContextType } from '../contexts/ThemeContext'; // Import ThemeContext
import QuestionPage from './main/questionPage';
import TagPage from './main/tagPage';
import NewQuestionPage from './main/newQuestion';
import NewAnswerPage from './main/newAnswer';
import AnswerPage from './main/answerPage';
import MessagingPage from './main/messagingPage';
import DirectMessage from './main/directMessage';
import Signup from './auth/signup';
import UsersListPage from './main/usersListPage';
import ProfileSettings from './profileSettings';
import AllGamesPage from './main/games/allGamesPage';
import GamePage from './main/games/gamePage';
import LeaderboardPage from './main/leaderboardPage';

const ProtectedRoute = ({
  user,
  socket,
  children,
}: {
  user: SafeDatabaseUser | null;
  socket: FakeSOSocket | null;
  children: JSX.Element;
}) => {
  if (!user || !socket) {
    return <Navigate to='/' />;
  }

  return <UserContext.Provider value={{ user, socket }}>{children}</UserContext.Provider>;
};

/**
 * Represents the main component of the application.
 * It manages the state for search terms, the main title, and theme.
 */
const FakeStackOverflow = ({ socket }: { socket: FakeSOSocket | null }) => {
  const [user, setUser] = useState<SafeDatabaseUser | null>(null);

  // Theme state and logic
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [colorblindMode, setColorblindMode] = useState<
    'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high-contrast'
  >('normal');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleSetColorblindMode = (
    mode: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high-contrast',
  ) => {
    setColorblindMode(mode);
  };

  const themeContextValue: ThemeContextType = {
    theme,
    toggleTheme,
    colorblindMode,
    setColorblindMode: handleSetColorblindMode,
  };

  // Update the body class when the theme or colorblind mode changes
  useEffect(() => {
    document.body.className = `${theme} colorblind-mode-${colorblindMode}`;
  }, [theme, colorblindMode]);

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <LoginContext.Provider value={{ setUser }}>
        <Routes>
          {/* Public Route */}
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          {/* Protected Routes */}
          {
            <Route
              element={
                <ProtectedRoute user={user} socket={socket}>
                  <Layout />
                </ProtectedRoute>
              }>
              <Route path='/home' element={<QuestionPage />} />
              <Route path='tags' element={<TagPage />} />
              <Route path='/messaging' element={<MessagingPage />} />
              <Route path='/messaging/direct-message' element={<DirectMessage />} />
              <Route path='/question/:qid' element={<AnswerPage />} />
              <Route path='/new/question' element={<NewQuestionPage />} />
              <Route path='/new/answer/:qid' element={<NewAnswerPage />} />
              <Route
                path='/users'
                element={
                  <div
                    style={{
                      marginLeft: '18%',
                      marginTop: '6%',
                      boxSizing: 'border-box',
                      position: 'absolute',
                      left: 0,
                      right: 0,
                    }}>
                    <UsersListPage />
                  </div>
                }
              />
              <Route path='/user/:username' element={<ProfileSettings />} />
              <Route path='/games' element={<AllGamesPage />} />
              <Route path='/games/:gameID' element={<GamePage />} />
              <Route path='/leaderboard' element={<LeaderboardPage />} />
            </Route>
          }
        </Routes>
      </LoginContext.Provider>
    </ThemeContext.Provider>
  );
};

export default FakeStackOverflow;
