import { Schema } from 'mongoose';

/**
 * Mongoose schema for the Pet collection.
 *
 * - `name`: the name of this Pet.
 * - `owner`: the username of the User who owns this Pet.
 * - `xp`: the XP Level of this Pet.
 * - `picture`: an string referencing the directory to the image representing this Pet.
 * - `accessories`: an array of strings referencing the directories to the images representing
 * accessories this Pet owns.
 */
const petSchema = new Schema({
  name: {
    type: String,
  },
  owner: {
    type: String,
    required: true,
  },
  xp: {
    type: Number,
    default: 0,
  },
  picture: {
    type: String,
    required: true,
  },
  accessories: [String],
});

export default petSchema;
