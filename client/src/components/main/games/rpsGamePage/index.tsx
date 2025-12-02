import React from 'react';
import './index.css';
import { Fab } from '@mui/material';
import { ContentCut } from '@mui/icons-material';
import { GameInstance, RPSGameState } from '../../../../types/types';
import useRPSGamePage from '../../../../hooks/useRPSGamePage';
import usePlayerRanks from '../../../../hooks/usePlayerRanks';
import RockIcon from './rock';
import PaperIcon from './paper';

/**
 * Component to display the "Rock Paper Scissors" game page, including the rules, game details, and functionality to make a move.
 * @param gameInstance The current instance of the Rock Paper Scissors game, including player details, game status, and moves.
 * @param isSpectator A flag indicating whether the user is spectating the game.
 * @returns A React component that shows:
 * - The rules of the Rock Paper Scissors game.
 * - The current game details, such as players, current round, and winner (if the game is over).
 * - Buttons for making a move (if the game is in progress and the user is not a spectator).
 */
const RPSGamePage = ({
  gameInstance,
  isSpectator,
}: {
  gameInstance: GameInstance<RPSGameState>;
  isSpectator: boolean;
}) => {
  const { selectedMove, handleMoveSelection } = useRPSGamePage(gameInstance);
  const playerRanks = usePlayerRanks(gameInstance.players); // Use the custom hook

  const getRankImageUrl = (rank: string | undefined) => {
    if (rank === 'Bronze') {
      return 'https://i.ibb.co/fzv9Yb76/Bronze-3-Rank.png';
    }
    if (rank === 'Silver') {
      return 'https://i.ibb.co/jv3XJLCC/Silver-3-Rank.png';
    }
    if (rank === 'Gold') {
      return 'https://i.ibb.co/1Yf8Y8qz/Gold-3-Rank.png';
    }
    return '';
  };

  return (
    <div className='rps_page_wrapper'>
      <>
        <div className='game-rules'>
          <h2>Rules of Rock Paper Scissors</h2>
          <p>The game of Rock Paper Scissors is played as follows:</p>
          <ol>
            <li>Each player chooses one of three options: Rock, Paper, or Scissors.</li>
            <li>Rock beats Scissors.</li>
            <li>Scissors beats Paper.</li>
            <li>Paper beats Rock.</li>
            <li>If both play the same, it will result in a draw and move to the next round.</li>
            <li>Careful, once you lock in your answer, you cannot change it!</li>
          </ol>
          <p>Best of 3 wins! Try to outsmart your opponent!</p>
        </div>
        <div className='game-details'>
          <h2 style={{ fontWeight: 500 }}>Current Game</h2>
          <p>
            <strong style={{ fontWeight: 500 }}>Player 1:</strong>{' '}
            {playerRanks[gameInstance.state.player1 ?? ''] && (
              <img
                src={getRankImageUrl(playerRanks[gameInstance.state.player1 ?? ''])}
                alt={playerRanks[gameInstance.state.player1 ?? '']}
                className='rank-image'
                title={playerRanks[gameInstance.state.player1 ?? '']}
                style={{
                  width: '20px',
                  height: '20px',
                  marginRight: '5px',
                  verticalAlign: 'middle',
                }}
              />
            )}
            {gameInstance.state.player1 || 'Waiting...'}
          </p>
          <p>
            <strong style={{ fontWeight: 500 }}>Player 2:</strong>{' '}
            {playerRanks[gameInstance.state.player2 ?? ''] && (
              <img
                src={getRankImageUrl(playerRanks[gameInstance.state.player2 ?? ''])}
                alt={playerRanks[gameInstance.state.player2 ?? '']}
                className='rank-image'
                title={playerRanks[gameInstance.state.player2 ?? '']}
                style={{
                  width: '20px',
                  height: '20px',
                  marginRight: '5px',
                  verticalAlign: 'middle',
                }}
              />
            )}
            {gameInstance.state.player2 || 'Waiting...'}
          </p>
          <p>
            <strong style={{ fontWeight: 500 }}>Spectators:</strong>{' '}
            {gameInstance.state.spectators?.join(', ') || 'None'}
          </p>
          <h2>
            <strong style={{ fontWeight: 500 }}>Current Round:</strong>{' '}
            {gameInstance.state.currentRound}
          </h2>
          <p>
            <strong style={{ fontWeight: 500 }}>Player 1 Wins:</strong>{' '}
            {gameInstance.state.player1Wins}
          </p>
          <p>
            <strong style={{ fontWeight: 500 }}>Player 2 Wins:</strong>{' '}
            {gameInstance.state.player2Wins}
          </p>
          {gameInstance.state.status === 'OVER' && (
            <p>
              <strong style={{ fontWeight: 500 }}>Winner:</strong>{' '}
              {gameInstance.state.winners?.map(winner => (
                <span key={winner}>
                  {playerRanks[winner] && (
                    <img
                      src={getRankImageUrl(playerRanks[winner])}
                      alt={playerRanks[winner]}
                      className='rank-image'
                      title={playerRanks[winner]}
                      style={{
                        width: '20px',
                        height: '20px',
                        marginRight: '5px',
                        verticalAlign: 'middle',
                      }}
                    />
                  )}
                  {winner}
                </span>
              )) || 'No winner'}
            </p>
          )}
          {gameInstance.state.status === 'IN_PROGRESS' && (
            <div className='rps-game-move'>
              <h3>Select Your Move</h3>
              {!isSpectator && !selectedMove && (
                <div
                  className='moves'
                  style={{ width: '50%', display: 'flex', flexDirection: 'row' }}>
                  <div
                    className='rock'
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}>
                    <Fab
                      className='btn-rock'
                      color='primary'
                      size='large'
                      aria-label='add'
                      onClick={() => handleMoveSelection('Rock')}
                      sx={{
                        'backgroundColor': 'var(--button-background)',
                        'marginBottom': '5px',
                        '&:hover': 'var(--button-hover)',
                        'color': 'white',
                      }}>
                      <RockIcon />
                    </Fab>
                    <div className='move_name' style={{ textAlign: 'center' }}>
                      Rock
                    </div>
                  </div>
                  <div
                    className='paper'
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}>
                    <Fab
                      className='btn-paper'
                      color='primary'
                      size='large'
                      aria-label='add'
                      onClick={() => handleMoveSelection('Paper')}
                      sx={{
                        'backgroundColor': 'var(--button-background)',
                        'marginBottom': '5px',
                        '&:hover': 'var(--button-hover)',
                        'color': 'white',
                      }}>
                      <PaperIcon />
                    </Fab>
                    <div className='move_name' style={{ textAlign: 'center' }}>
                      Paper
                    </div>
                  </div>
                  <div
                    className='paper'
                    style={{
                      flex: '1',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}>
                    <Fab
                      className='btn-paper'
                      color='primary'
                      size='large'
                      aria-label='add'
                      onClick={() => handleMoveSelection('Scissors')}
                      sx={{
                        'backgroundColor': 'var(--button-background)',
                        'marginBottom': '5px',
                        '&:hover': 'var(--button-hover)',
                        'color': 'white',
                      }}>
                      <ContentCut />
                    </Fab>
                    <div className='move_name' style={{ textAlign: 'center' }}>
                      Scissors
                    </div>
                  </div>
                </div>
              )}
              {!isSpectator && selectedMove && <p>You selected: {selectedMove}</p>}
              {!isSpectator && selectedMove && <p>Waiting for other player to choose...</p>}
              {isSpectator && (
                <p className='spectator-message'>
                  You are spectating this game. You cannot make moves.
                </p>
              )}
            </div>
          )}
        </div>
      </>
    </div>
  );
};

export default RPSGamePage;
