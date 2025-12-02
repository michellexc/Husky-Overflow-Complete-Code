import { Model } from 'mongoose';
import { GameInstance, RPSGameState } from '../types/types';
import GameModel from './games.model';
import rpsSchema from './schema/rps.schema';

/**
 * Mongoose model for the `RockPaperScissors` game, extending the `Game` model using a discriminator.
 *
 * This model adds specific fields from the `rockPaperScissorsSchema` to the `Game` collection, enabling operations
 * specific to the `RockPaperScissors` game type while sharing the same collection.
 */
const RPSModel: Model<GameInstance<RPSGameState>> = GameModel.discriminator('RPS', rpsSchema);

export default RPSModel;
