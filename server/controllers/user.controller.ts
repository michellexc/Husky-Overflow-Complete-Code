import express, { Request, Response, Router } from 'express';
import {
  UserRequest,
  User,
  UserCredentials,
  UserByUsernameRequest,
  FakeSOSocket,
  UpdateBiographyRequest,
  UpdateSignatureRequest,
  Pet,
  UpdatePetNameRequest,
  UpdatePetPictureRequest,
  UpdatePetAccessoryRequest,
} from '../types/types';
import {
  deleteUserByUsername,
  getUserByUsername,
  getUsersList,
  loginUser,
  saveUser,
  updateUser,
  incrementGameWins,
  recordMatchResult,
  addCoins,
  subtractCoins,
  calculateRankBonus,
  COINS_ENGAGEMENT_REWARD,
  COINS_WIN_REWARD,
  updateMMR,
} from '../services/user.service';
import SignatureModel from '../models/signature.model';

import {
  savePet,
  updatePet,
  addAccessoryToPet,
  removeAccessoryFromPet,
} from '../services/pet.service';

const userController = (socket: FakeSOSocket) => {
  const router: Router = express.Router();

  /**
   * Validates that the request body contains all required fields for a user.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUserBodyValid = (req: UserRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username !== '' &&
    req.body.password !== undefined &&
    req.body.password !== '';

  /**
   * Validates that the request body contains all required fields to update a biography.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUpdateBiographyBodyValid = (req: UpdateBiographyRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username.trim() !== '' &&
    req.body.biography !== undefined;

  /**
   * Validates that the request body contains all required fields to update a pet's name.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUpdatePetNameBodyValid = (req: UpdatePetNameRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username.trim() !== '' &&
    req.body.name !== undefined;

  /**
   * Validates that the request body contains all required fields to update a pet's picture.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUpdatePetPictureBodyValid = (req: UpdatePetPictureRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username.trim() !== '' &&
    req.body.picture !== undefined;

  /**
   * Validates that the request body contains all required fields to update a pet's picture.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUpdatePetAccessoryBodyValid = (req: UpdatePetAccessoryRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username.trim() !== '' &&
    req.body.accessory !== undefined &&
    req.body.type !== undefined &&
    (req.body.type === 'add' || req.body.type === 'remove');

  /**
   * Validates that the request body contains all required fields to update a signature.
   * @param req The incoming request containing user data.
   * @returns `true` if the body contains valid user fields; otherwise, `false`.
   */
  const isUpdateSignatureBodyValid = (req: UpdateSignatureRequest): boolean =>
    req.body !== undefined &&
    req.body.username !== undefined &&
    req.body.username.trim() !== '' &&
    req.body.signature !== undefined &&
    (req.body.signature.signatureText !== undefined ||
      req.body.signature.signatureImage !== undefined);

  /**
   * Handles the creation of a new user account.
   * @param req The request containing username, email, and password in the body.
   * @param res The response, either returning the created user or an error.
   * @returns A promise resolving to void.
   */
  const createUser = async (req: UserRequest, res: Response): Promise<void> => {
    if (!isUserBodyValid(req)) {
      res.status(400).send('Invalid user body');
      return;
    }

    const requestUser = req.body;
    // create a default Pet for this user, save the object to the database and add to User object below
    const userPet: Pet = {
      name: `${requestUser.username}'s pet`,
      owner: req.body.username,
      xp: 0,
      picture: 'https://i.ibb.co/1fdpX3SC/Screenshot-2025-03-18-231035.png',
      accessories: [],
    };

    const user: User = {
      ...requestUser,
      dateJoined: new Date(),
      biography: requestUser.biography ?? '',
      gameWins: 0,
      mmr: 1000,
      rankTier: 'Bronze',
      coins: 0,
    };

    try {
      const newPet = await savePet(userPet);
      if ('error' in newPet) {
        throw new Error(newPet.error);
      }

      user.pet = newPet;
      const result = await saveUser(user);

      if ('error' in result) {
        throw new Error(result.error);
      }

      // create default (blank) signature
      const defaultSignature = new SignatureModel({
        owner: result.username,
        image: '',
        text: '',
      });

      await defaultSignature.save();

      socket.emit('userUpdate', {
        user: result,
        type: 'created',
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(500).send(`Error when saving user: ${error}`);
    }
  };

  /**
   * Handles user login by validating credentials.
   * @param req The request containing username and password in the body.
   * @param res The response, either returning the user or an error.
   * @returns A promise resolving to void.
   */
  const userLogin = async (req: UserRequest, res: Response): Promise<void> => {
    try {
      if (!isUserBodyValid(req)) {
        res.status(400).send('Invalid user body');
        return;
      }

      const loginCredentials: UserCredentials = {
        username: req.body.username,
        password: req.body.password,
      };

      let user = await loginUser(loginCredentials);

      if ('error' in user) {
        throw Error(user.error);
      }

      // Give new users that login a pet if they don't already have one
      if (!user.pet) {
        const userPet: Pet = {
          name: `${req.body.username}'s pet`,
          owner: req.body.username,
          xp: 0,
          picture: 'https://i.ibb.co/1fdpX3SC/Screenshot-2025-03-18-231035.png',
          accessories: [],
        };
        const newPet = await savePet(userPet);
        if ('error' in newPet) {
          throw Error(newPet.error);
        }
        user = await updateUser(user.username, { pet: newPet });
      }

      res.status(200).json(user);
    } catch (error) {
      res.status(500).send('Login failed');
    }
  };

  /**
   * Retrieves a user by their username.
   * @param req The request containing the username as a route parameter.
   * @param res The response, either returning the user or an error.
   * @returns A promise resolving to void.
   */
  const getUser = async (req: UserByUsernameRequest, res: Response): Promise<void> => {
    try {
      const { username } = req.params;

      const user = await getUserByUsername(username);

      if ('error' in user) {
        throw Error(user.error);
      }

      res.status(200).json(user);
    } catch (error) {
      res.status(500).send(`Error when getting user by username: ${error}`);
    }
  };

  /**
   * Retrieves all users from the database.
   * @param res The response, either returning the users or an error.
   * @returns A promise resolving to void.
   */
  const getUsers = async (_: Request, res: Response): Promise<void> => {
    try {
      const users = await getUsersList();

      if ('error' in users) {
        throw Error(users.error);
      }

      res.status(200).json(users);
    } catch (error) {
      res.status(500).send(`Error when getting users: ${error}`);
    }
  };

  /**
   * Deletes a user by their username.
   * @param req The request containing the username as a route parameter.
   * @param res The response, either confirming deletion or returning an error.
   * @returns A promise resolving to void.
   */
  const deleteUser = async (req: UserByUsernameRequest, res: Response): Promise<void> => {
    try {
      const { username } = req.params;

      const deletedUser = await deleteUserByUsername(username);

      if ('error' in deletedUser) {
        throw Error(deletedUser.error);
      }

      socket.emit('userUpdate', {
        user: deletedUser,
        type: 'deleted',
      });
      res.status(200).json(deletedUser);
    } catch (error) {
      res.status(500).send(`Error when deleting user by username: ${error}`);
    }
  };

  /**
   * Resets a user's password.
   * @param req The request containing the username and new password in the body.
   * @param res The response, either confirming the update or returning an error.
   * @returns A promise resolving to void.
   */
  const resetPassword = async (req: UserRequest, res: Response): Promise<void> => {
    try {
      if (!isUserBodyValid(req)) {
        res.status(400).send('Invalid user body');
        return;
      }

      const updatedUser = await updateUser(req.body.username, { password: req.body.password });

      if ('error' in updatedUser) {
        throw Error(updatedUser.error);
      }

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating user password: ${error}`);
    }
  };

  /**
   * Updates a user's biography.
   * @param req The request containing the username and biography in the body.
   * @param res The response, either confirming the update or returning an error.
   * @returns A promise resolving to void.
   */
  const updateBiography = async (req: UpdateBiographyRequest, res: Response): Promise<void> => {
    try {
      if (!isUpdateBiographyBodyValid(req)) {
        res.status(400).send('Invalid user body');
        return;
      }

      // Validate that request has username and biography
      const { username, biography } = req.body;

      // Call the same updateUser(...) service used by resetPassword
      const updatedUser = await updateUser(username, { biography });

      if ('error' in updatedUser) {
        throw new Error(updatedUser.error);
      }

      // Emit socket event for real-time updates
      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating user biography: ${error}`);
    }
  };

  /**
   * Increments a user's game win counter.
   * @param req The request containing the username in the route parameter.
   * @param res The response, returning the updated user or an error.
   * @returns A promise resolving to void.
   */
  const addGameWin = async (req: UserByUsernameRequest, res: Response): Promise<void> => {
    try {
      const { winnerUsername, loserUsername } = req.body;

      // Determine additional coin rewards based on rank tiers
      const rankBonus = calculateRankBonus(winnerUsername.rankTier, loserUsername.rankTier);

      // Add a game win then add coins.
      let updatedUser = await incrementGameWins(winnerUsername);
      updatedUser = await addCoins(winnerUsername, COINS_WIN_REWARD + rankBonus);
      await updateMMR(winnerUsername, loserUsername);
      if ('error' in updatedUser) {
        throw new Error(updatedUser.error);
      }

      // Emit socket event for real-time updates
      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating user game wins: ${error}`);
    }
  };

  /**
   * Retrieves a user's rank by their username.
   * @param req The request containing the username as a route parameter.
   * @param res The response, either returning the user's rank or an error.
   * @returns A promise resolving to void.
   */
  const getUserRank = async (req: UserByUsernameRequest, res: Response): Promise<Response> => {
    try {
      const { username } = req.params;
      const user = await getUserByUsername(username);

      if ('error' in user) {
        return res.status(404).json({ error: user.error });
      }

      return res.status(200).json({ username: user.username, rankTier: user.rankTier });
    } catch (error) {
      return res.status(500).send(`Error when retrieving user rank: ${error}`);
    }
  };

  /**
   * Records a match result between two players, updating their mmr and ranks.
   * @param req The request containing winner and loser usernames.
   * @param res The response, returning updated user data or an error.
   */
  const matchResult = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { winnerUsername, loserUsername } = req.body;

      if (!winnerUsername || !loserUsername) {
        return res.status(400).send('Invalid match data');
      }

      const result = await recordMatchResult(winnerUsername, loserUsername);

      if ('error' in result) {
        return res.status(400).json({ error: result.error });
      }

      if (!('error' in result.winner)) {
        socket.emit('userUpdate', {
          user: result.winner,
          type: 'updated',
        });
      }

      if (!('error' in result.loser)) {
        socket.emit('userUpdate', {
          user: result.loser,
          type: 'updated',
        });
      }

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ error: 'Error recording match result' });
    }
  };

  /**
   * Retrieves a user's coins by their username.
   * @param req The request containing the username as a route parameter.
   * @param res The response, returning the user's coins or an error.
   */
  const getUserCoins = async (req: UserByUsernameRequest, res: Response): Promise<Response> => {
    try {
      const { username } = req.params;
      const user = await getUserByUsername(username);

      if ('error' in user) {
        return res.status(404).json({ error: user.error });
      }

      return res.status(200).json({ username: user.username, coins: user.coins });
    } catch (error) {
      return res.status(500).send(`Error when retrieving user coins: ${error}`);
    }
  };

  /**
   * Adds coins for user engagement (posting, commenting).
   * @param req The request containing the username.
   * @param res The response, returning the updated user or an error.
   */
  const addEngagementCoins = async (
    req: UserByUsernameRequest,
    res: Response,
  ): Promise<Response> => {
    try {
      const { username } = req.params;
      const updatedUser = await addCoins(username, COINS_ENGAGEMENT_REWARD);

      if ('error' in updatedUser) {
        return res.status(400).json({ error: updatedUser.error });
      }

      return res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).send(`Error when updating user Coins: ${error}`);
    }
  };

  /**
   * Spends a number of coins for the pet shop.
   * @param req The request containing the username.
   * @param res The response, returning the updated user or an error.
   * @param numCoins The number of coins to subtract.
   */
  const spendCoins = async (req: UserByUsernameRequest, res: Response): Promise<Response> => {
    try {
      const { username } = req.params;
      // Extract numCoins from the request body or query
      const numCoins = Number(req.body.numCoins); // or req.query.numCoins
      const updatedUser = await subtractCoins(username, numCoins);
      if ('error' in updatedUser) {
        return res.status(400).json({ error: updatedUser.error });
      }
      return res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).send(`Error when updating user Coins: ${error}`);
    }
  };

  /**
   * Updates a user's signature.
   * @param req The request containing the username.
   * @param res The response, returning the updated user or an error.
   */
  const updateSignature = async (req: UpdateSignatureRequest, res: Response): Promise<Response> => {
    try {
      if (!isUpdateSignatureBodyValid(req)) {
        return res.status(400).send('Invalid user body');
      }

      const { username, signature } = req.body;

      if (signature.signatureText && signature.signatureText.length > 100) {
        return res.status(400).json({ error: 'Signature text cannot exceed 100 characters' });
      }

      const user = await getUserByUsername(username);

      if ('error' in user) {
        return res.status(404).json({ error: user.error });
      }

      // Update the user's signature fields using the updateUser service
      const updatedUser = await updateUser(username, {
        signatureText: signature.signatureText,
        signatureImage: signature.signatureImage,
      });

      if ('error' in updatedUser) {
        return res.status(500).json({ error: updatedUser.error });
      }

      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      return res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).send(`Error when updating user Signature: ${error}`);
    }
  };

  /**
   * Updates a user's pet's name.
   * @param req The request containing the username and new name in the body.
   * @param res The response, either confirming the update or returning an error.
   * @returns A promise resolving to void.
   */
  const updatePetName = async (req: UpdatePetNameRequest, res: Response): Promise<void> => {
    try {
      if (!isUpdatePetNameBodyValid(req)) {
        res.status(400).send('Invalid pet body');
        return;
      }
      const { username, name } = req.body;

      const updatedPet = await updatePet(username, { name });

      if ('error' in updatedPet) {
        res.status(500).send(`Error when updating pet's name: ${updatedPet.error}`);
        return;
      }

      const updatedUser = await getUserByUsername(username);

      if ('error' in updatedUser) {
        throw Error(updatedUser.error);
      }

      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating pet's name: ${error}`);
    }
  };

  /**
   * Updates a user's pet's picture.
   * @param req The request containing the username and new name in the body.
   * @param res The response, either confirming the update or returning an error.
   * @returns A promise resolving to void.
   */
  const updatePetPicture = async (req: UpdatePetPictureRequest, res: Response): Promise<void> => {
    try {
      if (!isUpdatePetPictureBodyValid(req)) {
        res.status(400).send('Invalid pet body');
        return;
      }
      const { username, picture } = req.body;

      const updatedPet = await updatePet(username, { picture });

      if ('error' in updatedPet) {
        res.status(500).send(`Error when updating pet's name: ${updatedPet.error}`);
        return;
      }

      const updatedUser = await getUserByUsername(username);

      if ('error' in updatedUser) {
        throw Error(updatedUser.error);
      }

      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating pet's picture: ${error}`);
    }
  };

  /**
   * Updates a user's pet's accessories.
   * @param req The request containing the username of the pet's owner, the target accessory and whether to add or remove the accesory in the body.
   * @param res The response, either confirming the update or returning an error.
   * @returns A promise resolving to void.
   */
  const updatePetAccessory = async (
    req: UpdatePetAccessoryRequest,
    res: Response,
  ): Promise<void> => {
    try {
      if (!isUpdatePetAccessoryBodyValid(req)) {
        res.status(400).send('Invalid pet body');
        return;
      }
      const { username, accessory, type } = req.body;

      // if type == 'add' add the accessory to the list of the pet's accessories and subtract 5 coins
      if (type === 'add') {
        const updatedPet = await addAccessoryToPet(username, accessory);
        if ('error' in updatedPet) {
          res.status(500).send(`Error when adding accessory to pet: ${updatedPet.error}`);
          return;
        }
        await subtractCoins(req.body.username, 5);
      }
      // if type == 'remove' remove the accessory from the list of the pet's accessories
      if (type === 'remove') {
        const updatedPet = await removeAccessoryFromPet(username, accessory);
        if ('error' in updatedPet) {
          res.status(500).send(`Error when adding accessory to pet: ${updatedPet.error}`);
          return;
        }
        await subtractCoins(req.body.username, -5);
      }

      const updatedUser = await getUserByUsername(username);

      if ('error' in updatedUser) {
        throw Error(updatedUser.error);
      }
      socket.emit('userUpdate', {
        user: updatedUser,
        type: 'updated',
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).send(`Error when updating pet's accessory: ${error}`);
    }
  };

  // Define routes for the user-related operations.
  router.post('/signup', createUser);
  router.post('/login', userLogin);
  router.patch('/resetPassword', resetPassword);
  router.get('/getUser/:username', getUser);
  router.get('/getUsers', getUsers);
  router.delete('/deleteUser/:username', deleteUser);
  router.patch('/updateBiography', updateBiography);
  // Game wins and mmr
  router.patch('/addGameWin/:username', addGameWin);
  router.get('/getUserRank/:username', getUserRank);
  router.post('/recordMatch', matchResult);
  // Coins
  router.get('/getUserCoins/:username', getUserCoins);
  router.patch('/addEngagementCoins/:username', addEngagementCoins);
  router.patch('/spendCoins/:username', spendCoins);
  // Signature
  router.patch('/updateSignature', updateSignature);
  // Pet
  router.patch('/updatePetName', updatePetName);
  router.patch('/updatePetPicture', updatePetPicture);
  router.patch('/updatePetAccessory', updatePetAccessory);
  return router;
};

export default userController;
