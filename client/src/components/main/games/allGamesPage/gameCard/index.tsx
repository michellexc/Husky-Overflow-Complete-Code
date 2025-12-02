import React from 'react';
import './index.css';
import { Button } from '@mui/material';
import { PersonAdd, Visibility } from '@mui/icons-material';
import { GameInstance, GameState } from '../../../../../types/types';
import usePlayerRanks from '../../../../../hooks/usePlayerRanks';

/**
 * Component to display a game card with details about a specific game instance.
 * @param game The game instance to display.
 * @param handleJoin Function to handle joining the game as a player. Takes the game ID as an argument.
 * @param handleSpectate Function to handle joining the game as a spectator. Takes the game ID as an argument.
 * @returns A React component rendering the game details and join/spectate buttons.
 */
const GameCard = ({
  game,
  handleJoin,
  handleSpectate,
}: {
  game: GameInstance<GameState>;
  handleJoin: (gameID: string) => void;
  handleSpectate: (gameID: string) => void;
}) => {
  const playerRanks = usePlayerRanks(game.players); // Use the custom hook

  return (
    <div className='game-item'>
      <p style={{ fontWeight: 300 }}>
        <strong style={{ fontWeight: 500 }}>Game Type:</strong> {game.gameType}
      </p>
      <p style={{ fontWeight: 300 }}>
        <strong style={{ fontWeight: 500 }}>Status:</strong> {game.state.status.replace(/_/g, ' ')}
      </p>
      <ul className='game-players'>
        {game.players.map((player: string) => {
          const playerRank = playerRanks[player]; // Get the player's rank from the hook
          let rankImageUrl = '';
          if (playerRank === 'Bronze') {
            rankImageUrl = 'https://i.ibb.co/fzv9Yb76/Bronze-3-Rank.png';
          } else if (playerRank === 'Silver') {
            rankImageUrl = 'https://i.ibb.co/jv3XJLCC/Silver-3-Rank.png';
          } else if (playerRank === 'Gold') {
            rankImageUrl = 'https://i.ibb.co/1Yf8Y8qz/Gold-3-Rank.png';
          }

          return (
            <li key={`${game.gameID}-${player}`}>
              {rankImageUrl && (
                <img
                  src={rankImageUrl}
                  alt={playerRank}
                  className='rank-image'
                  title={playerRank}
                  style={{ width: '20px', height: '20px', marginRight: '5px' }}
                />
              )}
              {player}
            </li>
          );
        })}
      </ul>
      {game.state.status === 'WAITING_TO_START' && (
        <Button
          className='btn-join-game'
          variant='contained'
          size='small'
          onClick={() => handleJoin(game.gameID)}
          sx={{
            'backgroundColor': 'var(--button-background)',
            'marginBottom': '24px',
            'marginRight': '20px',
            '&:hover': {
              backgroundColor: 'var(--button-hover)',
            },
          }}
          startIcon={<PersonAdd />}>
          Join Game
        </Button>
      )}
      {(game.state.status === 'WAITING_TO_START' || game.state.status === 'IN_PROGRESS') && (
        <Button
          className='btn-spectate-game'
          variant='contained'
          size='small'
          onClick={() => handleSpectate(game.gameID)}
          sx={{
            'backgroundColor': 'var(--button-background)',
            'marginBottom': '24px',
            '&:hover': {
              backgroundColor: 'var(--button-hover)',
            },
          }}
          startIcon={<Visibility />}>
          Spectate Game
        </Button>
      )}
    </div>
  );
};

export default GameCard;
