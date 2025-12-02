import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useUserContext from './useUserContext';
import { GameInstance, NimGameState, GameMove, NimMove } from '../types/types';
import { recordMatchResult } from '../services/userService';
/**
 * Custom hook to manage the state and logic for the "Nim" game page,
 * including making a move and handling input changes.
 * @param gameInstance The current instance of the Nim game.
 * @returns An object containing the following:
 * - `user`: The current user from the context.
 * - `move`: The current move entered by the player.
 * - `handleMakeMove`: A function to send the player's move to the server via a socket event.
 * - `handleInputChange`: A function to update the move state based on user input (1 to 3 objects).
 */

const useNimGamePage = (gameInstance: GameInstance<NimGameState>) => {
  const { user, socket } = useUserContext();
  const [move, setMove] = useState<number | string>('');
  const [resultRecorded, setResultRecorded] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const isSpectator = searchParams.get('spectator') === 'true';

  const handleMakeMove = async () => {
    const nimMove: GameMove<NimMove> = {
      playerID: user.username,
      gameID: gameInstance.gameID,
      move: { numObjects: Number(move) },
    };

    socket.emit('makeMove', {
      gameID: gameInstance.gameID,
      move: nimMove,
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const numValue = Number(e.target.value.slice(-1));

    if (value === '' || (numValue >= 1 && numValue <= 3)) {
      setMove(value === '' ? 1 : numValue);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const recordResult = async () => {
      if (
        gameInstance.state.status === 'OVER' &&
        gameInstance.state.winners &&
        !resultRecorded &&
        isMounted &&
        !isSpectator
      ) {
        const winnerUsername = gameInstance.state.winners[0];
        const loserUsername = gameInstance.players.find(player => player !== winnerUsername) || '';
        if (winnerUsername === user.username) {
          // Only let the winner record
          try {
            await recordMatchResult(winnerUsername, loserUsername);
            setResultRecorded(true);
          } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Error recording match result:', error);
          }
        }
      }
    };

    recordResult();

    return () => {
      isMounted = false; // Cleanup function to prevent double execution
    };
  }, [
    gameInstance.state.status,
    gameInstance.state.winners,
    gameInstance.players,
    resultRecorded,
    user.username,
    isSpectator,
  ]);

  return {
    user,
    move,
    setMove,
    handleMakeMove,
    handleInputChange,
  };
};

export default useNimGamePage;
