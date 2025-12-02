import mongoose, { Model } from 'mongoose';
import signatureSchema from './schema/signature.schema';
import { DatabaseSignature } from '../types/types';

/**
 * Mongoose model for the Signature collection.
 *  * @type {Model<Signature>}
 */
const SignatureModel: Model<DatabaseSignature> = mongoose.model<DatabaseSignature>(
  'Signature',
  signatureSchema,
);

export default SignatureModel;
