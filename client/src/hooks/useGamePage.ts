import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useUserContext from './useUserContext';
import { GameErrorPayload, GameInstance, GameState, GameUpdatePayload } from '../types/types';
import { joinGame, leaveGame, leaveSpectate, spectateGame } from '../services/gamesService';

/**
 * Custom hook to manage the state and logic for the game page, including joining, spectating, leaving the game, and handling game updates.
 * @returns An object containing the following:
 * - `gameInstance`: The current game instance, or null if no game is joined.
 * - `error`: A string containing any error messages related to the game, or null if no errors exist.
 * - `handleLeaveGame`: A function to leave the current game and navigate back to the game list.
 */
const useGamePage = () => {
  const { user, socket } = useUserContext();
  const { gameID } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [gameInstance, setGameInstance] = useState<GameInstance<GameState> | null>(null);
  const [joinedGameID, setJoinedGameID] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleLeaveGame = async () => {
    const isSpectator = searchParams.get('spectator') === 'true';

    try {
      if (!isSpectator && joinedGameID && gameInstance?.state.status !== 'OVER') {
        // Only call leaveGame for players
        await leaveGame(joinedGameID, user.username);
      } else if (isSpectator && joinedGameID && gameInstance?.state.status !== 'OVER') {
        // Only call leaveGame for players
        await leaveSpectate(joinedGameID, user.username);
      }

      // Emit the leaveGame event for both players and spectators
      socket.emit('leaveGame', joinedGameID);

      // Reset the game state and navigate back to the games list
      setGameInstance(null);
      setJoinedGameID('');
      navigate('/games');
    } catch (err) {
      setError('Failed to leave the game.');
    }
  };

  useEffect(() => {
    const isSpectator = searchParams.get('spectator') === 'true';

    const handleJoinOrSpectateGame = async (id: string) => {
      try {
        let joinedGame;
        if (isSpectator) {
          // Call spectateGame if the user is a spectator
          joinedGame = await spectateGame(id, user.username);
        } else {
          // Call joinGame if the user is a player
          joinedGame = await joinGame(id, user.username);
        }
        setGameInstance(joinedGame);
        setJoinedGameID(joinedGame.gameID);
        socket.emit(isSpectator ? 'spectateGame' : 'joinGame', joinedGame.gameID);
      } catch (err) {
        setError('Failed to join or spectate the game.');
      }
    };

    if (gameID) {
      handleJoinOrSpectateGame(gameID);
    }

    const handleGameUpdate = (updatedState: GameUpdatePayload) => {
      setGameInstance(prevGameInstance =>
        prevGameInstance ? updatedState.gameInstance : prevGameInstance,
      );
      setError(null);
    };

    const handleGameError = (gameError: GameErrorPayload) => {
      if (gameError.player === user.username) {
        setError(gameError.error);
      }
    };

    socket.on('gameUpdate', handleGameUpdate);
    socket.on('gameError', handleGameError);

    return () => {
      socket.off('gameUpdate', handleGameUpdate);
      socket.off('gameError', handleGameError);
    };
  }, [gameID, searchParams, socket, user.username]);

  return {
    gameInstance,
    error,
    handleLeaveGame,
  };
};

export default useGamePage;
