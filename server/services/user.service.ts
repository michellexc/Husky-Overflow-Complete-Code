import UserModel from '../models/users.model';
import {
  DatabaseUser,
  SafeDatabaseUser,
  User,
  UserCredentials,
  UserResponse,
  UsersResponse,
} from '../types/types';

/**
 * Saves a new user to the database.
 *
 * @param {User} user - The user object to be saved, containing user details like username, password, etc.
 * @returns {Promise<UserResponse>} - Resolves with the saved user object (without the password) or an error message.
 */
export const saveUser = async (user: User): Promise<UserResponse> => {
  try {
    const result: DatabaseUser = await UserModel.create(user);

    if (!result) {
      throw Error('Failed to create user');
    }

    // Remove password field from returned object
    const safeUser: SafeDatabaseUser = {
      _id: result._id,
      username: result.username,
      dateJoined: result.dateJoined,
      biography: result.biography,
      gameWins: result.gameWins,
      mmr: result.mmr,
      mmrList: result.mmrList,
      rankTier: result.rankTier,
      coins: result.coins,
      signatureText: result.signatureText,
      signatureImage: result.signatureImage,
      pet: result.pet,
    };

    return safeUser;
  } catch (error) {
    return { error: `Error occurred when saving user: ${error}` };
  }
};

/**
 * Retrieves a user from the database by their username.
 *
 * @param {string} username - The username of the user to find.
 * @returns {Promise<UserResponse>} - Resolves with the found user object (without the password) or an error message.
 */
export const getUserByUsername = async (username: string): Promise<UserResponse> => {
  try {
    const result = await UserModel.findOne({ username }).select('-password').populate('pet');

    if (!result) {
      return { error: 'User not found' };
    }

    const safeUser: SafeDatabaseUser = {
      _id: result._id,
      username: result.username,
      dateJoined: result.dateJoined,
      biography: result.biography,
      gameWins: result.gameWins,
      mmr: result.mmr,
      mmrList: result.mmrList,
      rankTier: result.rankTier,
      coins: result.coins,
      signatureText: result.signatureText,
      signatureImage: result.signatureImage,
      pet: result.pet,
    };

    return safeUser;
  } catch (error) {
    return { error: `Error when fetching user: ${error}` };
  }
};

/**
 * Retrieves all users from the database.
 * Users documents are returned in the order in which they were created, oldest to newest.
 *
 * @returns {Promise<UsersResponse>} - Resolves with the found user objects (without the passwords) or an error message.
 */
export const getUsersList = async (): Promise<UsersResponse> => {
  try {
    const users: SafeDatabaseUser[] = await UserModel.find().select('-password');

    if (!users) {
      throw Error('Users could not be retrieved');
    }

    return users;
  } catch (error) {
    return { error: `Error occurred when finding users: ${error}` };
  }
};

/**
 * Authenticates a user by verifying their username and password.
 *
 * @param {UserCredentials} loginCredentials - An object containing the username and password.
 * @returns {Promise<UserResponse>} - Resolves with the authenticated user object (without the password) or an error message.
 */
export const loginUser = async (loginCredentials: UserCredentials): Promise<UserResponse> => {
  const { username, password } = loginCredentials;

  try {
    const user: SafeDatabaseUser | null = await UserModel.findOne({ username, password }).select(
      '-password',
    );

    if (!user) {
      throw Error('Authentication failed');
    }

    return user;
  } catch (error) {
    return { error: `Error occurred when authenticating user: ${error}` };
  }
};

/**
 * Deletes a user from the database by their username.
 *
 * @param {string} username - The username of the user to delete.
 * @returns {Promise<UserResponse>} - Resolves with the deleted user object (without the password) or an error message.
 */
export const deleteUserByUsername = async (username: string): Promise<UserResponse> => {
  try {
    const deletedUser: SafeDatabaseUser | null = await UserModel.findOneAndDelete({
      username,
    }).select('-password');

    if (!deletedUser) {
      throw Error('Error deleting user');
    }

    return deletedUser;
  } catch (error) {
    return { error: `Error occurred when finding user: ${error}` };
  }
};

/**
 * Updates user information in the database.
 *
 * @param {string} username - The username of the user to update.
 * @param {Partial<User>} updates - An object containing the fields to update and their new values.
 * @returns {Promise<UserResponse>} - Resolves with the updated user object (without the password) or an error message.
 */
export const updateUser = async (
  username: string,
  updates: Partial<User>,
): Promise<UserResponse> => {
  try {
    const updatedUser: SafeDatabaseUser | null = await UserModel.findOneAndUpdate(
      { username },
      { $set: updates },
      { new: true },
    )
      .select('-password')
      .populate('pet');

    if (!updatedUser) {
      throw Error('Error updating user');
    }

    return updatedUser;
  } catch (error) {
    return { error: `Error occurred when updating user: ${error}` };
  }
};

/**
 * Coin Rewards:
 * - +10 coins per game win.
 * - +5 coins per engagement (e.g., posting, commenting).
 */
export const COINS_WIN_REWARD = 10;
export const COINS_ENGAGEMENT_REWARD = 5;

/**
 * Increments the game win counter and coins for a user.
 *
 * @param {string} username - The username of the user who won a game.
 * @returns {Promise<UserResponse>} - Resolves with the updated user object (without the password) or an error message.
 */
export const incrementGameWins = async (username: string): Promise<UserResponse> => {
  try {
    const updatedUser: SafeDatabaseUser | null = await UserModel.findOneAndUpdate(
      { username },
      // Winning a game grants coins, losing does nothing
      { $inc: { gameWins: 1 } },
      { new: true },
    ).select('-password');

    if (!updatedUser) {
      throw Error('Error updating user');
    }

    return updatedUser;
  } catch (error) {
    return { error: `Error occurred when updating user: ${error}` };
  }
};

/**
 * Adds coins to a user.
 *
 * @param {string} username - The username of the engaged user.
 * @param {number} numCoins - How many coins to add.
 * @returns {Promise<UserResponse>} - Resolves with the updated user object or an error message.
 */
export const addCoins = async (username: string, numCoins: number): Promise<UserResponse> => {
  try {
    const updatedUser: SafeDatabaseUser | null = await UserModel.findOneAndUpdate(
      { username },
      { $inc: { coins: numCoins } },
      { new: true },
    ).select('-password');

    if (!updatedUser) {
      throw Error('Error updating user coins');
    }

    return updatedUser;
  } catch (error) {
    return { error: `Error occurred when updating user coins: ${error}` };
  }
};

/**
 * Subtracts coins from a user.
 *
 * @param {string} username - The username of the engaged user.
 * @param {number} numCoins - How many coins to subtract.
 * @returns {Promise<UserResponse>} - Resolves with the updated user object or an error message.
 */
export const subtractCoins = async (username: string, numCoins: number): Promise<UserResponse> => {
  try {
    const updatedUser: SafeDatabaseUser | null = await UserModel.findOneAndUpdate(
      { username },
      { $inc: { coins: 0 - numCoins } },
      { new: true },
    ).select('-password');

    if (!updatedUser) {
      throw Error('Error updating user coins');
    }

    return updatedUser;
  } catch (error) {
    return { error: `Error occurred when updating user coins: ${error}` };
  }
};

/**
 * Calculates the additional coin reward based on the rank tiers of the winner and loser.
 * @param winnerRank The rank tier of the winner.
 * @param loserRank The rank tier of the loser.
 * @returns The additional coin reward.
 */
export const calculateRankBonus = (winnerRank: string, loserRank: string): number => {
  const rankOrder = ['Bronze', 'Silver', 'Gold']; // Define rank hierarchy
  const winnerRankIndex = rankOrder.indexOf(winnerRank);
  const loserRankIndex = rankOrder.indexOf(loserRank);

  if (winnerRankIndex < loserRankIndex) {
    // Winner is a lower rank than the loser
    const rankDifference = loserRankIndex - winnerRankIndex;
    if (rankDifference === 1) {
      return 10; // +10 coins for beating one rank higher
    }
    if (rankDifference === 2) {
      return 20; // +20 coins for beating two ranks higher
    }
  }

  return 0; // No bonus if winner is the same or higher rank
};

/**
 * Determines the rank tier based on MMR.
 *
 * @param {number} mmr - The player's MMR score.
 * @returns {string} - The corresponding rank tier.
 */
const getRankTier = (mmr: number): string => {
  if (mmr >= 1600) return 'Gold';
  if (mmr >= 1200) return 'Silver';
  return 'Bronze';
};

/**
 * Fetches a user's MMR history.
 * @param username - The unique username of the user.
 * @returns A promise that resolves to an array of mmr history records.
 * @throws {Error} If the request fails.
 */
export const getMmrHistory = async (username: string) => {
  const user = await UserModel.findOne({ userUsername: username });
  if (!user) return { error: 'User not found' };
  return user.mmrList;
};

/**
 * Updates MMR using the Elo rating system, saves it to a list, and assigns rank tiers.
 *
 * @param {string} winnerUsername - The username of the winning user.
 * @param {string} loserUsername - The username of the loser user.
 */
export const updateMMR = async (winnerUsername: string, loserUsername: string) => {
  const k = 32; // constant to control rating changes

  const winner = await UserModel.findOne({ username: winnerUsername });
  const loser = await UserModel.findOne({ username: loserUsername });

  if (!winner || !loser) return { error: 'One or both users not found' };

  if (winner.mmr === undefined) winner.mmr = 1000;
  if (winner.mmrList === undefined) winner.mmrList = [1000];
  if (loser.mmr === undefined) loser.mmr = 1000;
  if (loser.mmrList === undefined) loser.mmrList = [1000];

  // Calculate expected win probabilities
  const expectedWinner = 1 / (1 + 10 ** ((loser.mmr - winner.mmr) / 400));
  const expectedLoser = 1 / (1 + 10 ** ((winner.mmr - loser.mmr) / 400));

  // Update MMR based on match outcome
  winner.mmr += Math.round(k * (1 - expectedWinner));
  loser.mmr += Math.round(k * (0 - expectedLoser));

  // Ensure MMR doesn't fall below 0
  winner.mmr = Math.max(winner.mmr, 0);
  loser.mmr = Math.max(loser.mmr, 0);

  // Update rank tiers
  winner.rankTier = getRankTier(winner.mmr);
  loser.rankTier = getRankTier(loser.mmr);

  // Directly push the new MMR values to the mmrList arrays
  winner.mmrList.push(winner.mmr);
  loser.mmrList.push(loser.mmr);

  await winner.save();
  await loser.save();

  return { success: true };
};

/**
 * Records a match result, updating game wins, MMR, and rank tiers for both players.
 *
 * @param {string} winnerUsername - The username of the winner
 * @param {string} loserUsername - The username of the loser
 * @returns {Promise<{ winner: UserResponse, loser: UserResponse } | { error: string }>} - Resolves with updated user data or error message
 */
export const recordMatchResult = async (
  winnerUsername: string,
  loserUsername: string,
): Promise<{ winner: UserResponse; loser: UserResponse } | { error: string }> => {
  try {
    // Increment wins for the winner
    const winner = await incrementGameWins(winnerUsername);
    if ('error' in winner) return { error: winner.error };

    const updatedWinner = await getUserByUsername(winnerUsername);
    const updatedLoser = await getUserByUsername(loserUsername);

    if ('error' in updatedWinner || 'error' in updatedLoser) {
      return { error: 'Error updating MMR for users' };
    }

    // Determine additional coin rewards based on rank tiers
    const rankBonus = calculateRankBonus(
      updatedWinner.rankTier || 'Gold',
      updatedLoser.rankTier || 'Gold',
    );

    // Update MMR and rank tiers for both users
    await updateMMR(winnerUsername, loserUsername);
    // Only add coins for winner
    await addCoins(winnerUsername, COINS_WIN_REWARD + rankBonus);

    return { winner: updatedWinner, loser: updatedLoser };
  } catch (error) {
    return { error: `Error occurs when recording match result: ${error}` };
  }
};
