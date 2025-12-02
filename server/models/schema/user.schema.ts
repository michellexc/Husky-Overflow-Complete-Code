import { Schema } from 'mongoose';

/**
 * Mongoose schema for the User collection.
 *
 * This schema defines the structure for storing users in the database.
 * Each User includes the following fields:
 * - `username`: The username of the user.
 * - `password`: The encrypted password securing the user's account.
 * - `dateJoined`: The date the user joined the platform.
 * - `biography`: A short user biography.
 * - `gameWins`: The number of games won by the user.
 * - `mmr`: The mmr of the user.
 * - `mmrList`: A list of the user's past and current MMR.
 * - `rankTier`: The user's rank tier (Bronze, Silver, Gold) based of their MMR.
 * - `coins`: The user's total amount of coins that can be spent in the pet shop.
 * - `pet`: The user's current pet.
 */
const userSchema: Schema = new Schema(
  {
    username: {
      type: String,
      unique: true,
      immutable: true,
    },
    password: {
      type: String,
    },
    dateJoined: {
      type: Date,
    },
    biography: {
      type: String,
      default: '',
    },
    gameWins: {
      type: Number,
      default: 0,
      min: 0,
    },
    mmr: {
      type: Number,
      default: 1000,
      min: 0,
    },
    mmrList: {
      type: Array,
      default: [1000],
    },
    rankTier: {
      type: String,
      default: 'Bronze',
    },
    coins: {
      type: Number,
      default: 0,
      min: 0,
    },
    pet: {
      type: Schema.Types.ObjectId,
      ref: 'Pet',
    },
    signatureText: {
      type: String,
      default: '',
      maxLength: 100,
    },
    signatureImage: {
      type: String,
      default: '',
    },
  },
  { collection: 'User' },
);

export default userSchema;
