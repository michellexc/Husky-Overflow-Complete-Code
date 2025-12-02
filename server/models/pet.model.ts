import mongoose, { Model } from 'mongoose';
import petSchema from './schema/pet.schema';
import { DatabasePet } from '../types/types';

/**
 * Mongoose model for the Pet collection.
 *  * @type {Model<Pet>}
 */
const PetModel: Model<DatabasePet> = mongoose.model<DatabasePet>('Pet', petSchema);

export default PetModel;
