import React from 'react';
import './index.css';
import { Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { GameInstance, NimGameState } from '../../../../types/types';
import useNimGamePage from '../../../../hooks/useNimGamePage';
import usePlayerRanks from '../../../../hooks/usePlayerRanks';

/**
 * Component to display the "Nim" game page, including the rules, game details, and functionality to make a move.
 * @param gameInstance The current instance of the Nim game, including player details, game status, and remaining objects.
 * @param isSpectator A flag indicating whether the user is spectating the game.
 * @returns A React component that shows:
 * - The rules of the Nim game.
 * - The current game details, such as players, current turn, remaining objects, and winner (if the game is over).
 * - An input field for making a move (if the game is in progress and the user is not a spectator) and a submit button to finalize the move.
 */
const NimGamePage = ({
  gameInstance,
  isSpectator,
}: {
  gameInstance: GameInstance<NimGameState>;
  isSpectator: boolean;
}) => {
  const { user, setMove, move, handleMakeMove } = useNimGamePage(gameInstance);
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
    <div className='nim_page_wrapper'>
      <>
        <div className='game-rules'>
          <h2>Rules of Nim</h2>
          <p>The game of Nim is played as follows:</p>
          <ol>
            <li>The game starts with a pile of objects.</li>
            <li>Players take turns removing objects from the pile.</li>
            <li>On their turn, a player must remove 1, 2, or 3 objects from the pile.</li>
            <li>The player who removes the last object loses the game.</li>
          </ol>
          <p>Think strategically and try to force your opponent into a losing position!</p>
        </div>
        <div className='game-details'>
          <h2>Current Game</h2>
          <p>
            <strong>Player 1:</strong>{' '}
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
            <strong>Player 2:</strong>{' '}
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
            <strong>Spectators:</strong> {gameInstance.state.spectators?.join(', ') || 'None'}
          </p>
          <p>
            <strong>Current Player to Move:</strong>{' '}
            {gameInstance.players[gameInstance.state.moves.length % 2]}
          </p>
          <p>
            <strong>Remaining Objects:</strong> {gameInstance.state.remainingObjects}
          </p>
          {gameInstance.state.status === 'OVER' && (
            <p>
              <strong>Winner:</strong>{' '}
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
            <div className='nim-game-move'>
              <h3>Make Your Move</h3>
              {!isSpectator && (
                <>
                  <div style={{ width: '100px' }}>
                    <FormControl fullWidth sx={{ marginBottom: '12px' }}>
                      <InputLabel id='Move select' sx={{ color: 'var(--text-color)' }}>
                        Move
                      </InputLabel>
                      <Select
                        sx={{
                          'border': '1px solid gray',
                          '.MuiSvgIcon-root ': {
                            fill: 'var(--text-color)!important',
                          },
                        }}
                        label='Move'
                        value={move}
                        onChange={e =>
                          e.target.value === '' ? setMove('1') : setMove(e.target.value)
                        }>
                        <MenuItem value='1'>1</MenuItem>
                        <MenuItem value='2'>2</MenuItem>
                        <MenuItem value='3'>3</MenuItem>
                      </Select>
                    </FormControl>
                  </div>
                  <Button
                    className='btn-submit'
                    onClick={handleMakeMove}
                    variant='contained'
                    disabled={
                      gameInstance.players[gameInstance.state.moves.length % 2] !== user.username
                    }>
                    Submit Move
                  </Button>
                </>
              )}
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

export default NimGamePage;
