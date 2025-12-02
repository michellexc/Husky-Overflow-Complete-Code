import { GameMove, RPSGameState, RPSMove } from '../../types/types';
import Game from './game';

/**
 * Represents a game of Rock Paper Scissors, extending the generic Game class.
 *
 * This class contains the specific game logic for playing Rock Paper Scissors.
 */
class RPSGame extends Game<RPSGameState, RPSMove> {
  /**
   * Constructor for the RPSGame class, initializes the game state and type.
   */
  public constructor() {
    super(
      {
        status: 'WAITING_TO_START',
        moves: [],
        player1Wins: 0,
        player2Wins: 0,
        currentRound: 1,
      },
      'RPS',
    );
  }

  /**
   * Applies a move to the game state.
   * @param move The move to apply.
   */
  public applyMove(move: GameMove<RPSMove>): void {
    // Ensure the game is in progress.
    if (this.state.status !== 'IN_PROGRESS') {
      throw new Error('Invalid move: game is not in progress');
    }

    const currentRoundMoves = this.state.moves[this.state.currentRound - 1] || {
      player1: null,
      player2: null,
    };

    if (move.playerID === this.state.player1) {
      currentRoundMoves.player1 = move.move;
    } else if (move.playerID === this.state.player2) {
      currentRoundMoves.player2 = move.move;
    } else {
      throw new Error('Invalid move: player not in game');
    }

    const updatedMoves = [...this.state.moves];
    updatedMoves[this.state.currentRound - 1] = currentRoundMoves;

    this.state = {
      ...this.state,
      moves: updatedMoves,
    };

    // Determine the winner of the round if both players have made their moves
    if (currentRoundMoves.player1 && currentRoundMoves.player2) {
      const { player1, player2 } = currentRoundMoves;
      if (player1.move === player2.move) {
        // It's a draw, no one wins this round
      } else if (
        (player1.move === 'Rock' && player2.move === 'Scissors') ||
        (player1.move === 'Paper' && player2.move === 'Rock') ||
        (player1.move === 'Scissors' && player2.move === 'Paper')
      ) {
        this.state.player1Wins += 1;
      } else {
        this.state.player2Wins += 1;
      }

      // Check if any player has won 2 rounds
      if (this.state.player1Wins === 2) {
        this.state = {
          ...this.state,
          status: 'OVER',
          winners: [this.state.player1!],
        };
      } else if (this.state.player2Wins === 2) {
        this.state = {
          ...this.state,
          status: 'OVER',
          winners: [this.state.player2!],
        };
      } else {
        // Reset moves for the next round
        this.state.currentRound += 1;
      }
    }
  }

  /**
   * Joins a player to the game. The game can only be joined if it is waiting to start.
   * @param playerID The ID of the player joining the game.
   * @throws Will throw an error if the player cannot join.
   */
  protected _join(playerID: string): void {
    if (this.state.status !== 'WAITING_TO_START') {
      throw new Error('Cannot join game: already started');
    }

    if (this._players.includes(playerID)) {
      throw new Error('Cannot join game: player already in game');
    }

    if (this.state.player1 === undefined) {
      this.state = { ...this.state, player1: playerID };
    } else if (this.state.player2 === undefined) {
      this.state = { ...this.state, player2: playerID };
    }

    if (this.state.player1 !== undefined && this.state.player2 !== undefined) {
      this.state = { ...this.state, status: 'IN_PROGRESS' };
    }
  }

  protected _spectate(playerID: string): void {
    if (this.state.status !== 'WAITING_TO_START' && this.state.status !== 'IN_PROGRESS') {
      throw new Error('Cannot spectate game: already over');
    }
    // if (this.state.spectators?.includes(playerID)) {
    //   throw new Error('Player is already spectating this game.');
    // }
    this.state = { ...this.state, spectators: [...(this.state.spectators ?? []), playerID] };
  }

  /**
   * Removes a player from the game. If a player leaves during an ongoing game, the game ends.
   * @param playerID The ID of the player leaving the game.
   * @throws Will throw an error if the player is not in the game.
   */
  protected _leave(playerID: string): void {
    if (!this._players.includes(playerID)) {
      throw new Error(`Cannot leave game: player ${playerID} is not in the game.`);
    }

    if (this.state.status === 'WAITING_TO_START' && this.state.player1 === playerID) {
      this.state = { ...this.state, player1: undefined };
    } else if (this.state.status === 'IN_PROGRESS') {
      if (this.state.player1 === playerID && this.state.player2 !== undefined) {
        this.state = {
          ...this.state,
          status: 'OVER',
          player1: undefined,
          winners: [this.state.player2],
        };
      } else if (this.state.player2 === playerID && this.state.player1 !== undefined) {
        this.state = {
          ...this.state,
          status: 'OVER',
          player2: undefined,
          winners: [this.state.player1],
        };
      }
    }
  }

  protected _leaveSpectate(playerID: string): void {
    // Check if the player is a spectator
    if (this.state.spectators?.includes(playerID)) {
      // Remove the spectator from the spectators array
      this.state = {
        ...this.state,
        spectators: this.state.spectators.filter(spectator => spectator !== playerID),
      };
    }
  }
}

export default RPSGame;
