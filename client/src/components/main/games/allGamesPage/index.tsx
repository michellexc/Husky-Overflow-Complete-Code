import React, { useState } from 'react';
import './index.css';
import {
  Close,
  Add,
  HorizontalSplit,
  ContentCut,
  Refresh,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import { Fab } from '@mui/material';
import useAllGamesPage from '../../../../hooks/useAllGamesPage';
import GameCard from './gameCard';

/**
 * Component to display the "All Games" page, which provides functionality to view, create, and join games.
 * @returns A React component that includes:
 * - A "Create Game" button to open a modal for selecting a game type.
 * - A list of available games, each rendered using the `GameCard` component.
 * - A refresh button to reload the list of available games from the server.
 */
const AllGamesPage = () => {
  const {
    availableGames,
    handleJoin,
    handleSpectate,
    fetchGames,
    isModalOpen,
    handleToggleModal,
    handleSelectGameType,
    error,
  } = useAllGamesPage();

  const [openAvailableGames, setOpenAvailableGames] = useState(true);
  const [openArchivedGames, setOpenArchivedGames] = useState(false);

  return (
    <div className='game_page_wrapper'>
      <div className='page'>
        <div className='game-controls'>
          <Fab
            className='btn-create-game'
            color='primary'
            aria-label='add'
            onClick={handleToggleModal}
            sx={{
              'backgroundColor': isModalOpen ? 'var(--error-color)' : 'var(--button-background)',
              'marginRight': '24px',
              '&:hover': {
                backgroundColor: isModalOpen ? 'var(--error-hover-color)' : 'var(--button-hover)',
              },
            }}>
            {isModalOpen ? <Close /> : <Add />}
          </Fab>
        </div>

        {isModalOpen && (
          <div className='game-modal'>
            <div className='modal-content'>
              <h2 style={{ fontWeight: 400 }}>Select Game Type</h2>
              <Fab
                variant='extended'
                size='small'
                onClick={() => handleSelectGameType('Nim')}
                sx={{
                  marginRight: '30px',
                  marginTop: '10px',
                  padding: '10px',
                }}>
                <HorizontalSplit sx={{ mr: 1 }} />
                Nim
              </Fab>
              <Fab
                variant='extended'
                size='small'
                onClick={() => handleSelectGameType('RPS')}
                sx={{
                  marginTop: '10px',
                  padding: '10px',
                }}>
                <ContentCut sx={{ mr: 1 }} />
                Rock, Paper, Scissors
              </Fab>
            </div>
          </div>
        )}

        <div className='game-available'>
          <div className='game-list'>
            {error && <div className='game-error'>{error}</div>}
            <div
              onClick={() => setOpenAvailableGames(!openAvailableGames)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center',
              }}>
              <h2 style={{ fontWeight: 400, marginRight: 0 }}>Available Games</h2>
              {openAvailableGames ? (
                <ExpandLess sx={{ cursor: 'pointer', fontSize: 40 }} />
              ) : (
                <ExpandMore sx={{ cursor: 'pointer', fontSize: 40 }} />
              )}
            </div>
            <Fab
              className='refresh-game'
              aria-label='refresh game'
              size='small'
              onClick={fetchGames}
              sx={{
                marginRight: '24px',
                marginBottom: '24px',
              }}>
              <Refresh />
            </Fab>
            {openAvailableGames && (
              <div className='game-items available_games'>
                {availableGames
                  .filter(
                    game =>
                      game.state.status === 'WAITING_TO_START' ||
                      game.state.status === 'IN_PROGRESS',
                  )
                  .map(game => (
                    <GameCard
                      key={game.gameID}
                      game={game}
                      handleJoin={handleJoin}
                      handleSpectate={handleSpectate}
                    />
                  ))}
              </div>
            )}
            <div
              onClick={() => setOpenArchivedGames(!openArchivedGames)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center',
              }}>
              <h2 style={{ fontWeight: 400, marginRight: 0 }}>Archived Games</h2>
              {openArchivedGames ? (
                <ExpandLess sx={{ cursor: 'pointer', fontSize: 40 }} />
              ) : (
                <ExpandMore sx={{ cursor: 'pointer', fontSize: 40 }} />
              )}
            </div>
            {openArchivedGames && (
              <div className='game-items archived_games'>
                {availableGames
                  .filter(game => game.state.status === 'OVER')
                  .map(game => (
                    <GameCard
                      key={game.gameID}
                      game={game}
                      handleJoin={handleJoin}
                      handleSpectate={handleSpectate}
                    />
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllGamesPage;
