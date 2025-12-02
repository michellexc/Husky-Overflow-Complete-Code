import axios from 'axios';
import { UserCredentials, SafeDatabaseUser, MatchResult } from '../types/types';
import api from './config';

const USER_API_URL = `${process.env.REACT_APP_SERVER_URL}/user`;

/**
 * Function to get users
 *
 * @throws Error if there is an issue fetching users.
 */
const getUsers = async (): Promise<SafeDatabaseUser[]> => {
  const res = await api.get(`${USER_API_URL}/getUsers`);
  if (res.status !== 200) {
    throw new Error('Error when fetching users');
  }
  return res.data;
};

/**
 * Function to get users
 *
 * @throws Error if there is an issue fetching users.
 */
const getUserByUsername = async (username: string): Promise<SafeDatabaseUser> => {
  const res = await api.get(`${USER_API_URL}/getUser/${username}`);
  if (res.status !== 200) {
    throw new Error('Error when fetching user');
  }
  return res.data;
};

/**
 * Function to get user rank
 *
 * @throws Error if there is an issue fetching users.
 */
const getUserRank = async (username: string): Promise<SafeDatabaseUser> => {
  const res = await api.get(`${USER_API_URL}/getUserRank/${username}`);
  if (res.status !== 200) {
    throw new Error('Error when fetching user');
  }
  return res.data;
};

/**
 * Sends a POST request to create a new user account.
 *
 * @param user - The user credentials (username and password) for signup.
 * @returns {Promise<User>} The newly created user object.
 * @throws {Error} If an error occurs during the signup process.
 */
const createUser = async (user: UserCredentials): Promise<SafeDatabaseUser> => {
  try {
    const res = await api.post(`${USER_API_URL}/signup`, user);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`Error while signing up: ${error.response.data}`);
    } else {
      throw new Error('Error while signing up');
    }
  }
};

/**
 * Sends a POST request to authenticate a user.
 *
 * @param user - The user credentials (username and password) for login.
 * @returns {Promise<User>} The authenticated user object.
 * @throws {Error} If an error occurs during the login process.
 */
const loginUser = async (user: UserCredentials): Promise<SafeDatabaseUser> => {
  try {
    const res = await api.post(`${USER_API_URL}/login`, user);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`Error while logging in: ${error.response.data}`);
    } else {
      throw new Error('Error while logging in');
    }
  }
};

/**
 * Deletes a user by their username.
 * @param username - The unique username of the user
 * @returns A promise that resolves to the deleted user data
 * @throws {Error} If the request to the server is unsuccessful
 */
const deleteUser = async (username: string): Promise<SafeDatabaseUser> => {
  const res = await api.delete(`${USER_API_URL}/deleteUser/${username}`);
  if (res.status !== 200) {
    throw new Error('Error when deleting user');
  }
  return res.data;
};

/**
 * Resets the password for a user.
 * @param username - The unique username of the user
 * @param newPassword - The new password to be set for the user
 * @returns A promise that resolves to the updated user data
 * @throws {Error} If the request to the server is unsuccessful
 */
const resetPassword = async (username: string, newPassword: string): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/resetPassword`, {
    username,
    password: newPassword,
  });
  if (res.status !== 200) {
    throw new Error('Error when resetting password');
  }
  return res.data;
};

/**
 * Updates the user's biography.
 * @param username The unique username of the user
 * @param newBiography The new biography to set for this user
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const updateBiography = async (
  username: string,
  newBiography: string,
): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/updateBiography`, {
    username,
    biography: newBiography,
  });
  if (res.status !== 200) {
    throw new Error('Error when updating biography');
  }
  return res.data;
};

/**
 * Records a match result between two players, updating their mmr and ranks.
 * @param winnerUsername The username of the winning player.
 * @param loserUsername The username of the losing player.
 * @returns A promise resolving to the result of the match recording.
 * @throws Error if the request fails.
 */
const recordMatchResult = async (
  winnerUsername: string,
  loserUsername: string,
): Promise<MatchResult> => {
  try {
    const res = await api.post(`${USER_API_URL}/recordMatch`, { winnerUsername, loserUsername });
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(`Error recording match result: ${error.response.data}`);
    } else {
      throw new Error('Error recording match result');
    }
  }
};

/**
 * Updates the pet's name.
 * @param username The unique username of the user
 * @param name The new name to set for this user's pet
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const updatePetName = async (username: string, newName: string): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/updatePetName`, {
    username,
    name: newName,
  });
  if (res.status !== 200) {
    throw new Error('Error when updating pet name');
  }
  return res.data;
};

/**
 * Updates the pets's picture.
 * @param username The unique username of the owner of the pet
 * @param newPicture The new picture to set for this user's pet
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const updatePetPicture = async (
  username: string,
  newPicture: string,
): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/updatePetPicture`, {
    username,
    picture: newPicture,
  });
  if (res.status !== 200) {
    throw new Error('Error when updating pet name');
  }
  return res.data;
};

/**
 * Adds an accessory to a Pet.
 * @param username The unique username of the pet's owner
 * @param accessory The accessory to add
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const addAccessoryToPet = async (
  username: string,
  accessory: string,
): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/updatePetAccessory`, {
    username,
    accessory,
    type: 'add',
  });
  if (res.status !== 200) {
    throw new Error('Error when adding pet accessory');
  }
  return res.data;
};

/**
 * Removes accessory from a Pet.
 * @param username The unique username of the pet's owner
 * @param accessory The accessory to remove
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const removeAccessoryFromPet = async (
  username: string,
  accessory: string,
): Promise<SafeDatabaseUser> => {
  const res = await api.patch(`${USER_API_URL}/updatePetAccessory`, {
    username,
    accessory,
    type: 'remove',
  });
  if (res.status !== 200) {
    throw new Error('Error when removing pet accessory');
  }
  return res.data;
};

/**
 * Updates the user's signature.
 * @param username The unique username of the user
 * @param signatureText The text content of the signature
 * @param signatureImage The URL of the signature image (optional)
 * @returns A promise resolving to the updated user
 * @throws Error if the request fails
 */
const updateSignature = async (
  username: string,
  signatureText: string,
  signatureImage?: string,
): Promise<SafeDatabaseUser> => {
  if (signatureText.length > 100) {
    throw new Error('Signature text cannot exceed 100 characters');
  }
  const res = await api.patch(`${USER_API_URL}/updateSignature`, {
    username,
    signature: {
      signatureText,
      signatureImage,
    },
  });
  if (res.status !== 200) {
    throw new Error('Error when updating signature');
  }
  return res.data;
};

export {
  getUsers,
  getUserByUsername,
  loginUser,
  createUser,
  deleteUser,
  resetPassword,
  updateBiography,
  recordMatchResult,
  updatePetName,
  updatePetPicture,
  addAccessoryToPet,
  removeAccessoryFromPet,
  updateSignature,
  getUserRank,
};
