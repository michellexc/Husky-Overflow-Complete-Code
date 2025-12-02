import mongoose from 'mongoose';
import PetModel from '../../models/pet.model';
import {
  savePet,
  updatePet,
  addAccessoryToPet,
  removeAccessoryFromPet,
} from '../../services/pet.service';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const mockingoose = require('mockingoose');

const pet = {
  name: 'Fluffy',
  owner: 'user123',
  xp: 100,
  picture: 'path/to/picture.png',
  accessories: [],
};

const databasePet = {
  ...pet,
  _id: new mongoose.Types.ObjectId(),
};

describe('Pet Service', () => {
  beforeEach(() => {
    mockingoose.resetAll();
  });

  describe('savePet', () => {
    it('should return the saved pet', async () => {
      mockingoose(PetModel).toReturn(databasePet, 'create');

      const savedPet = await savePet(pet);
      if ('error' in savedPet) {
        throw new Error('Expected saved pet, got error');
      }
      expect(savedPet._id).toBeDefined();
      expect(savedPet.name).toEqual(pet.name);
      expect(savedPet.owner).toEqual(pet.owner);
      expect(savedPet.xp).toEqual(pet.xp);
      expect(savedPet.picture).toEqual(pet.picture);
    });

    it('should throw an error if error occurs when saving to database', async () => {
      jest
        .spyOn(PetModel, 'create')
        .mockRejectedValueOnce(() => new Error('Error saving document'));

      const saveError = await savePet(pet);
      expect('error' in saveError).toBe(true);
    });
  });

  describe('updatePet', () => {
    it('should return the updated pet when updated successfully', async () => {
      const updates = { xp: 150 };
      const updatedPet = { ...databasePet, ...updates };
      mockingoose(PetModel).toReturn(updatedPet, 'findOneAndUpdate');

      const result = await updatePet(pet.owner, updates);
      if ('error' in result) {
        throw new Error('Expected updated pet, got error');
      }
      expect(result.xp).toEqual(150);
    });

    it('should throw an error if the pet is not found', async () => {
      const updates = { xp: 200 };
      mockingoose(PetModel).toReturn(null, 'findOneAndUpdate');

      const updateError = await updatePet(pet.owner, updates);
      expect('error' in updateError).toBe(true);
    });

    it('should throw an error if there is a database error', async () => {
      const updates = { xp: 250 };
      mockingoose(PetModel).toReturn(new Error('Error updating pet'), 'findOneAndUpdate');

      const updateError = await updatePet(pet.owner, updates);
      expect('error' in updateError).toBe(true);
    });
  });

  describe('addAccessoryToPet', () => {
    it('should add an accessory to the pet when pet exists', async () => {
      const accessory = 'coolHat';
      mockingoose(PetModel).toReturn(databasePet, 'findOne');
      const updatedPet = { ...databasePet, accessories: [accessory] };
      mockingoose(PetModel).toReturn(updatedPet, 'findOneAndUpdate');

      const result = await addAccessoryToPet(pet.owner, accessory);
      if ('error' in result) {
        throw new Error('Expected pet with accessory added, got error');
      }
      expect(result.accessories).toContain(accessory);
    });

    it('should throw an error if pet does not exist', async () => {
      const accessory = 'coolHat';
      mockingoose(PetModel).toReturn(null, 'findOne');

      const result = await addAccessoryToPet(pet.owner, accessory);
      expect('error' in result).toBe(true);
    });

    it('should throw an error if updated pet is not found after adding accessory', async () => {
      const accessory = 'coolHat';
      // Simulate pet exists
      mockingoose(PetModel).toReturn(databasePet, 'findOne');
      // Simulate findOneAndUpdate returns null
      mockingoose(PetModel).toReturn(null, 'findOneAndUpdate');

      const result = await addAccessoryToPet(pet.owner, accessory);
      expect('error' in result).toBe(true);
    });
  });

  describe('removeAccessoryFromPet', () => {
    it('should remove an accessory from the pet when pet exists and accessory is present', async () => {
      const accessory = 'coolHat';
      // Simulate pet exists with the accessory in its list
      const petWithAccessory = { ...databasePet, accessories: [accessory, 'otherAccessory'] };
      mockingoose(PetModel).toReturn(petWithAccessory, 'findOne');
      // Simulate updated pet after accessory removal
      const updatedPet = { ...databasePet, accessories: ['otherAccessory'] };
      mockingoose(PetModel).toReturn(updatedPet, 'findOneAndUpdate');

      const result = await removeAccessoryFromPet(pet.owner, accessory);
      if ('error' in result) {
        throw new Error('Expected pet with accessory removed, got error');
      }
      expect(result.accessories).not.toContain(accessory);
    });

    it('should throw an error if pet does not exist', async () => {
      const accessory = 'coolHat';
      mockingoose(PetModel).toReturn(null, 'findOne');

      const result = await removeAccessoryFromPet(pet.owner, accessory);
      expect('error' in result).toBe(true);
    });

    it('should throw an error if updated pet is not found after accessory removal', async () => {
      const accessory = 'coolHat';
      mockingoose(PetModel).toReturn(databasePet, 'findOne');
      mockingoose(PetModel).toReturn(null, 'findOneAndUpdate');

      const result = await removeAccessoryFromPet(pet.owner, accessory);
      expect('error' in result).toBe(true);
    });
  });
});
