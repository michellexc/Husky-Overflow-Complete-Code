import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useUserContext from './useUserContext';
import { GameInstance, RPSGameState, GameMove, RPSMove } from '../types/types';
import { recordMatchResult } from '../services/userService';

/**
 * Custom hook to manage the state and logic for the "Rock Paper Scissors" game page,
 * including making a move and handling move selection.
 * @param gameInstance The current instance of the Rock Paper Scissors game.
 * @returns An object containing the following:
 * - `user`: The current user from the context.
 * - `selectedMove`: The move selected by the player.
 * - `handleMoveSelection`: A function to update the selected move based on user input.
 * - `handleSubmitMove`: A function to send the player's move to the server via a socket event.
 */

const useRPSGamePage = (gameInstance: GameInstance<RPSGameState>) => {
  const { user, socket } = useUserContext();
  const [selectedMove, setSelectedMove] = useState<'Rock' | 'Paper' | 'Scissors' | null>(null);
  const [resultRecorded, setResultRecorded] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const isSpectator = searchParams.get('spectator') === 'true';

  const handleMoveSelection = (move: 'Rock' | 'Paper' | 'Scissors') => {
    setSelectedMove(move);
    const gameMove: GameMove<RPSMove> = {
      playerID: user.username,
      gameID: gameInstance.gameID,
      move: { move },
    };

    socket.emit('makeMove', {
      gameID: gameInstance.gameID,
      move: gameMove,
    });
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

  useEffect(() => {
    // Reset selectedMove when the current round changes
    setSelectedMove(null);
  }, [gameInstance.state.currentRound]);

  return {
    user,
    selectedMove,
    handleMoveSelection,
    // handleSubmitMove,
  };
};

export default useRPSGamePage;
