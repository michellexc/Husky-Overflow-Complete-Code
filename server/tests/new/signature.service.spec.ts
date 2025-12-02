import mongoose from 'mongoose';
import SignatureModel from '../../models/signature.model';
import { saveSignature, updateSignature } from '../../services/signature.service';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mockingoose = require('mockingoose');

const signature = {
  owner: 'user123',
  image: 'http://example.com/signature.png',
  text: 'My awesome signature',
};

const databaseSignature = {
  ...signature,
  _id: new mongoose.Types.ObjectId(),
};

describe('Signature Service', () => {
  beforeEach(() => {
    mockingoose.resetAll();
  });

  describe('saveSignature', () => {
    it('should return the saved signature', async () => {
      mockingoose(SignatureModel).toReturn(databaseSignature, 'create');

      const savedSignature = await saveSignature(signature);
      if ('error' in savedSignature) {
        throw new Error('Expected saved signature, got error');
      }
      expect(savedSignature._id).toBeDefined();
      expect(savedSignature.owner).toEqual(signature.owner);
      expect(savedSignature.image).toEqual(signature.image);
      expect(savedSignature.text).toEqual(signature.text);
    });

    it('should return an error if saving fails', async () => {
      jest
        .spyOn(SignatureModel, 'create')
        .mockRejectedValueOnce(new Error('Error saving document'));

      const saveError = await saveSignature(signature);
      expect('error' in saveError).toBe(true);
    });
  });

  describe('updateSignature', () => {
    it('should return the updated signature when update is successful', async () => {
      const updates = {
        text: 'Updated signature text',
        image: 'http://example.com/updated.png',
      };
      const updatedSignature = { ...databaseSignature, ...updates };
      mockingoose(SignatureModel).toReturn(updatedSignature, 'findOneAndUpdate');

      const result = await updateSignature(signature.owner, updates);
      if ('error' in result) {
        throw new Error('Expected updated signature, got error');
      }
      expect(result.text).toEqual(updates.text);
      expect(result.image).toEqual(updates.image);
    });

    it('should return an error if signature is not found', async () => {
      const updates = { text: 'Updated text' };
      mockingoose(SignatureModel).toReturn(null, 'findOneAndUpdate');

      const updateError = await updateSignature(signature.owner, updates);
      expect('error' in updateError).toBe(true);
    });

    it('should return an error if a database error occurs during update', async () => {
      const updates = { image: 'http://example.com/updated.png' };
      mockingoose(SignatureModel).toReturn(
        new Error('Error updating signature'),
        'findOneAndUpdate',
      );

      const updateError = await updateSignature(signature.owner, updates);
      expect('error' in updateError).toBe(true);
    });
  });
});
