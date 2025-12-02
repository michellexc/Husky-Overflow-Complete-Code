import { useEffect, useState } from 'react';
import { getUserByUsername } from '../services/userService';

/**
 * Custom hook to fetch player ranks.
 * @param players Array of player usernames.
 * @returns An object mapping player usernames to their rank tiers.
 */
const usePlayerRanks = (players: string[]) => {
  const [playerRanks, setPlayerRanks] = useState<{ [player: string]: string }>({});

  useEffect(() => {
    const fetchPlayerRanks = async () => {
      try {
        const ranks = await Promise.all(
          players.map(async player => {
            try {
              const user = await getUserByUsername(player); // Fetch user data
              return { player, rankTier: user.rankTier }; // Return player and rank
            } catch (error) {
              // eslint-disable-next-line no-console
              console.error(`Failed to fetch rank for player ${player}:`, error);
              return { player, rankTier: 'Unknown' }; // Handle errors gracefully
            }
          }),
        );

        // Convert the array of ranks into an object
        const ranksObject = ranks.reduce(
          (acc, { player, rankTier }) => {
            acc[player] = rankTier || 'Unknown';
            return acc;
          },
          {} as { [player: string]: string },
        );

        setPlayerRanks(ranksObject); // Update state with fetched ranks
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to fetch player ranks:', error);
      }
    };

    fetchPlayerRanks();
  }, [players]);

  return playerRanks;
};

export default usePlayerRanks;
