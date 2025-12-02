import mongoose from 'mongoose';
import GameModel from '../../models/games.model';
import findGames from '../../services/game.service';
import { GameInstance, RPSGameState } from '../../types/types';
import UserModel from '../../models/users.model';
import { updateMMR } from '../../services/user.service';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mockingoose = require('mockingoose');

const gameState1: GameInstance<RPSGameState> = {
  state: { moves: [], status: 'WAITING_TO_START', player1Wins: 0, player2Wins: 0, currentRound: 1 },
  gameID: 'testGameID1',
  players: ['user1'],
  gameType: 'RPS',
};

const gameState2: GameInstance<RPSGameState> = {
  state: { moves: [], status: 'IN_PROGRESS', player1Wins: 1, player2Wins: 0, currentRound: 2 },
  gameID: 'testGameID2',
  players: ['user1', 'user2'],
  gameType: 'RPS',
};

const gameState3: GameInstance<RPSGameState> = {
  state: {
    moves: [],
    status: 'OVER',
    winners: ['user1'],
    player1Wins: 2,
    player2Wins: 1,
    currentRound: 3,
  },
  gameID: 'testGameID3',
  players: ['user1', 'user2'],
  gameType: 'RPS',
};

const gameModelFindSpy = jest.spyOn(GameModel, 'find');

describe('findGames', () => {
  it('should return all games when provided undefined arguments', async () => {
    mockingoose(GameModel).toReturn([gameState1, gameState2, gameState3], 'find');

    const games = await findGames(undefined, undefined);

    expect(games).toEqual([gameState3, gameState2, gameState1]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({});
  });

  it('should return games with the matching gameType', async () => {
    mockingoose(GameModel).toReturn([gameState1, gameState2, gameState3], 'find');

    const games = await findGames('RPS', undefined);

    expect(games).toEqual([gameState3, gameState2, gameState1]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({ gameType: 'RPS' });
  });

  it('should return games with the matching status', async () => {
    mockingoose(GameModel).toReturn([gameState2], 'find');

    const games = await findGames(undefined, 'IN_PROGRESS');

    expect(games).toEqual([gameState2]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({ 'state.status': 'IN_PROGRESS' });
  });

  it('should return games with the matching gameType and status', async () => {
    mockingoose(GameModel).toReturn([gameState3], 'find');

    const games = await findGames('RPS', 'OVER');

    expect(games).toEqual([gameState3]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({ 'gameType': 'RPS', 'state.status': 'OVER' });
  });

  it('should return an empty list for database error', async () => {
    mockingoose(GameModel).toReturn(new Error('database error'), 'find');

    const games = await findGames(undefined, undefined);

    expect(games).toEqual([]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({});
  });

  it('should return an empty list for no games found', async () => {
    mockingoose(GameModel).toReturn(null, 'find');

    const games = await findGames(undefined, undefined);

    expect(games).toEqual([]);
    expect(gameModelFindSpy).toHaveBeenCalledWith({});
  });
});

describe('updateMMR', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    mockingoose(UserModel).reset();
  });

  it('should correctly update MMR and rank tiers for players starting at default MMR (1000 vs 1000)', async () => {
    const mockWinner = {
      username: 'winnerUser',
      mmr: 1000,
      rankTier: 'Bronze',
      save: jest.fn().mockResolvedValue(true),
    };
    const mockLoser = {
      username: 'loserUser',
      mmr: 1000,
      rankTier: 'Bronze',
      save: jest.fn().mockResolvedValue(true),
    };

    jest
      .spyOn(UserModel, 'findOne')
      .mockResolvedValueOnce(mockWinner)
      .mockResolvedValueOnce(mockLoser);

    const result = await updateMMR('winnerUser', 'loserUser');
    expect(result).toEqual({ success: true });
    expect(mockWinner.mmr).toBe(1016);
    expect(mockLoser.mmr).toBe(984);
    expect(mockWinner.rankTier).toBe('Bronze');
    expect(mockLoser.rankTier).toBe('Bronze');
    expect(mockWinner.save).toHaveBeenCalled();
    expect(mockLoser.save).toHaveBeenCalled();
  });

  it('should correctly update MMR and rank tiers for players with non-default initial MMR', async () => {
    const mockWinner = {
      username: 'winnerUser',
      mmr: 1590,
      rankTier: 'Bronze',
      save: jest.fn().mockResolvedValue(true),
    };
    const mockLoser = {
      username: 'loserUser',
      mmr: 1400,
      rankTier: 'Silver',
      save: jest.fn().mockResolvedValue(true),
    };

    jest
      .spyOn(UserModel, 'findOne')
      .mockResolvedValueOnce(mockWinner)
      .mockResolvedValueOnce(mockLoser);

    const result = await updateMMR('winnerUser', 'loserUser');
    expect(result).toEqual({ success: true });
    expect(mockWinner.mmr).toBe(1598);
    expect(mockLoser.mmr).toBe(1392);
    expect(mockWinner.rankTier).toBe('Silver');
    expect(mockLoser.rankTier).toBe('Silver');
    expect(mockWinner.save).toHaveBeenCalled();
    expect(mockLoser.save).toHaveBeenCalled();
  });

  it('should return an error if one or both users are not found', async () => {
    jest.spyOn(UserModel, 'findOne').mockResolvedValue(null);
    const result = await updateMMR('nonexistentWinner', 'nonexistentLoser');
    expect(result).toEqual({ error: 'One or both users not found' });
  });
});

afterAll(async () => {
  await mongoose.disconnect();
});
