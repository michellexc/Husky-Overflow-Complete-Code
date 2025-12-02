import { useState, useEffect } from 'react';
import { getUsers } from '../services/userService';
import { SafeDatabaseUser } from '../types/types';

const fetchUsers = async () => {
  try {
    const res = await getUsers();
    return res || [];
  } catch (error) {
    return [];
  }
};

const useLeaderboardPage = () => {
  const [users, setUsers] = useState<SafeDatabaseUser[]>([]);
  const [search, setSearch] = useState('');
  const [rankTier, setRankTier] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchUsers();
      const sortedUsers = data.sort((a, b) => (b.mmr ?? 0) - (a.mmr ?? 0));
      setUsers(sortedUsers);
    };

    fetchData();
  }, []);

  const filteredUsers = users.filter(
    user =>
      user.username.toLowerCase().includes(search.toLowerCase()) &&
      (rankTier === '' || user.rankTier === rankTier),
  );

  return {
    users,
    filteredUsers,
    search,
    setSearch,
    rankTier,
    setRankTier,
  };
};

export default useLeaderboardPage;
