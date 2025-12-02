import SignatureModel from '../models/signature.model';
import { DatabaseSignature, Signature, SignatureResponse } from '../types/types';

/**
 * Saves a new signature to the database.
 *
 * @param {Signature} signature - The signature object to be saved.
 * @returns {Promise<SignatureResponse>} - Resolves with the saved signature object or an error message.
 */
export const saveSignature = async (signature: Signature): Promise<SignatureResponse> => {
  try {
    const result: DatabaseSignature = await SignatureModel.create(signature);

    if (!result) {
      throw Error('Failed to create signature');
    }

    return result;
  } catch (error) {
    return { error: `Error occurred when saving signature: ${error}` };
  }
};

/**
 * Updates signature information in the database.
 *
 * @param {string} owner - The username of the owner of the signature to update.
 * @param {Partial<Signature>} updates - An object containing the fields to update and their new values.
 * @returns {Promise<SignatureResponse>} - Resolves with the updated user object (without the password) or an error message.
 */
export const updateSignature = async (
  username: string,
  updates: Partial<Signature>,
): Promise<SignatureResponse> => {
  try {
    const updatedSignature: DatabaseSignature | null = await SignatureModel.findOneAndUpdate(
      { owner: username },
      { $set: updates },
      { new: true },
    );

    if (!updatedSignature) {
      throw Error('Error updating user');
    }

    return updatedSignature;
  } catch (error) {
    return { error: `Error occurred when updating signature: ${error}` };
  }
};
