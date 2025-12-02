import { Schema } from 'mongoose';

/**
 * Mongoose schema for the Rock Paper Scissors game state.
 *
 * This schema defines the structure of the game state specific to the Rock Paper Scissors game. It includes the following fields:
 * - `moves`: An array of moves made by the players. Each move contains:
 *    - `move`: The move made by the player (e.g., 'Rock', 'Paper', or 'Scissors').
 * - `player1`: The username of the first player.
 * - `player2`: The username of the second player.
 * - `winners`: An array of usernames of the players who won the game.
 * - `status`: The current game status, which can be one of the following values:
 *    - `'IN_PROGRESS'`: The game is ongoing.
 *    - `'WAITING_TO_START'`: The game is waiting to start.
 *    - `'OVER'`: The game is finished.
 */
const rpsGameStateSchema = new Schema({
  moves: [
    {
      move: { type: String, enum: ['Rock', 'Paper', 'Scissors'], required: true },
    },
  ],
  player1: { type: String },
  player2: { type: String },
  winners: [{ type: String }],
  status: { type: String, enum: ['IN_PROGRESS', 'WAITING_TO_START', 'OVER'], required: true },
});

const rpsSchema = new Schema({
  state: { type: rpsGameStateSchema, required: true },
});

export default rpsSchema;
