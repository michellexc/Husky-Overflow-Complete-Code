import { Schema } from 'mongoose';
/**
 * Mongoose schema for the Signature collection.
 *
 * This schema defines the structure for storing signatures in the database.
 * Each signature includes the following fields:
 * - `_id`: The ID of the `Signature` (unique)
 * - `owner`: A String of the username that the signature belongs to.
 * - `image`: An image of the contents of the signature, represented as String (image url).
 * - `text`: A String of the textual contents of the signature.
 */
const signatureSchema: Schema = new Schema(
  {
    owner: {
      type: String,
    },
    image: {
      type: String, // image url
    },
    text: {
      type: String,
    },
  },
  { collection: 'Signature' },
);

export default signatureSchema;
