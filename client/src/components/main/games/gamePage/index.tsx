import React from 'react';
import './index.css';
import { useSearchParams } from 'react-router-dom';
import { Fab } from '@mui/material';
import { Logout } from '@mui/icons-material';
import RPSGamePage from '../rpsGamePage';
import NimGamePage from '../nimGamePage';
import useGamePage from '../../../../hooks/useGamePage';
import { GameInstance, NimGameState, RPSGameState } from '../../../../types/types';

/**
 * Component to display the game page for a specific game type, including controls and game state.
 * @returns A React component rendering:
 * - A header with the game title and current game status.
 * - A "Leave Game" button to exit the current game.
 * - The game component specific to the game type (e.g., `NimGamePage` for "Nim").
 * - An error message if an error occurs during the game.
 */
const GamePage = () => {
  const { gameInstance, error, handleLeaveGame } = useGamePage();
  const [searchParams] = useSearchParams();
  const isSpectator = searchParams.get('spectator') === 'true';

  /**
   * Renders the appropriate game component based on the game type.
   * @param gameType The type of the game to render (e.g., "Nim").
   * @returns A React component corresponding to the specified game type, or a
   * fallback message for unknown types.
   */
  const renderGameComponent = (gameType: string) => {
    if (!gameInstance) return null;

    switch (gameType) {
      case 'Nim':
        return (
          <NimGamePage
            gameInstance={gameInstance as GameInstance<NimGameState>}
            isSpectator={isSpectator}
          />
        );
      case 'RPS':
        return (
          <RPSGamePage
            gameInstance={gameInstance as GameInstance<RPSGameState>}
            isSpectator={isSpectator}
          />
        );
      default:
        return <div>Unknown game type</div>;
    }
  };

  return (
    <div className='game-page'>
      <header className='game-header'>
        <h1>{gameInstance ? gameInstance.gameType : 'Game'}</h1>
        <p className='game-status'>
          <strong style={{ fontWeight: 500 }}>Status:</strong>{' '}
          {gameInstance ? gameInstance.state.status.replace(/_/g, ' ') : 'Not started'}
        </p>
      </header>

      <div className='game-controls'>
        <Fab
          className='btn-create-game'
          variant='extended'
          color='primary'
          aria-label='add'
          onClick={handleLeaveGame}
          sx={{
            'backgroundColor': 'var(--button-background)',
            'marginLeft': '24px',
            'marginRight': '24px',
            '&:hover': {
              backgroundColor: 'var(--button-hover)',
            },
          }}>
          <Logout />
          Leave Game
        </Fab>
      </div>

      {gameInstance && renderGameComponent(gameInstance.gameType)}

      {error && <div className='game-error'>{error}</div>}
    </div>
  );
};

export default GamePage;
