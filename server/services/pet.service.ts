import PetModel from '../models/pet.model';
import { DatabasePet, Pet, PetResponse } from '../types/types';

/**
 * Saves a new pet to the database.
 *
 * @param {Pet} pet - The pet object to be saved.
 * @returns {Promise<PetResponse>} - Resolves with the saved pet object or an error message.
 */
export const savePet = async (pet: Pet): Promise<PetResponse> => {
  try {
    const result: DatabasePet = await PetModel.create(pet);

    if (!result) {
      throw Error('Failed to create pet');
    }

    return result;
  } catch (error) {
    return { error: `Error occurred when saving pet: ${error}` };
  }
};

/**
 * Updates pet information in the database.
 *
 * @param {string} owner - The username of the owner of the pet to update.
 * @param {Partial<Pet>} updates - An object containing the fields to update and their new values.
 * @returns {Promise<PetResponse>} - Resolves with the updated user object (without the password) or an error message.
 */
export const updatePet = async (username: string, updates: Partial<Pet>): Promise<PetResponse> => {
  try {
    const updatedPet: DatabasePet | null = await PetModel.findOneAndUpdate(
      { owner: username },
      { $set: updates },
      { new: true },
    );

    if (!updatedPet) {
      throw Error('Error updating user');
    }

    return updatedPet;
  } catch (error) {
    return { error: `Error occurred when updating pet: ${error}` };
  }
};

/**
 * Adds an accessory to a pet's accessories.
 * @param username - The username of the owner of the pet to modify.
 * @param accesory - The string of the accessory to add.
 * @returns {Promise<PetResponse>} - The updated pet or an error message.
 */
export const addAccessoryToPet = async (
  username: string,
  accessory: string,
): Promise<PetResponse> => {
  try {
    // Validate if pet exists
    const pet: DatabasePet | null = await PetModel.findOne({ owner: username });

    if (!pet) {
      throw new Error('Pet does not exist.');
    }

    const updatedPet: DatabasePet | null = await PetModel.findOneAndUpdate(
      { owner: username },
      { $addToSet: { accessories: accessory } },
      { new: true },
    );
    if (!updatedPet) {
      throw new Error('Pet not found');
    }

    return updatedPet;
  } catch (error) {
    return { error: `Error add accessory to pet: ${(error as Error).message}` };
  }
};

/**
 * Removes an accessory from a pet's accessories.
 * @param username - The username of the owner of the pet to modify.
 * @param accesory - The string of the accessory to remove.
 * @returns {Promise<PetResponse>} - The updated pet or an error message.
 */
export const removeAccessoryFromPet = async (
  username: string,
  accessory: string,
): Promise<PetResponse> => {
  try {
    // Validate if pet exists
    const pet: DatabasePet | null = await PetModel.findOne({ owner: username });

    if (!pet) {
      throw new Error('Pet does not exist.');
    }

    const updatedPet: DatabasePet | null = await PetModel.findOneAndUpdate(
      { owner: username },
      { $pull: { accessories: accessory } },
      { new: true },
    );
    if (!updatedPet) {
      throw new Error('Pet not found.');
    }

    return updatedPet;
  } catch (error) {
    return { error: `Error removing accessory from pet: ${(error as Error).message}` };
  }
};
