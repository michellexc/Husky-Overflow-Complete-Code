import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import useLeaderboardPage from '../../../hooks/useLeaderboardPage';
import './index.css';
import useUserContext from '../../../hooks/useUserContext';

// Register the Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LeaderboardPage: React.FC = () => {
  const { users, filteredUsers, search, setSearch, rankTier, setRankTier } = useLeaderboardPage();
  const [showGraph, setShowGraph] = useState(false);

  // Derive currentUser from the users array.
  const { user } = useUserContext();

  const renderLeaderboard = () => (
    <>
      <h2 style={{ fontWeight: 400 }}>Leaderboard</h2>
      <input
        type='text'
        placeholder='Search by username...'
        value={search}
        onChange={e => setSearch(e.target.value)}
        className='search-input'
      />
      <div style={{ width: '100px' }}>
        <FormControl fullWidth sx={{ marginBottom: '12px' }}>
          <InputLabel id='Rank select' sx={{ color: 'var(--text-color)' }}>
            Rank
          </InputLabel>
          <Select
            sx={{
              'border': '1px solid gray',
              '.MuiSvgIcon-root ': {
                fill: 'var(--text-color)!important',
              },
            }}
            label='Rank'
            value={rankTier}
            onChange={e => setRankTier(e.target.value)}>
            <MenuItem value=''>All Ranks</MenuItem>
            <MenuItem value='Bronze'>Bronze</MenuItem>
            <MenuItem value='Silver'>Silver</MenuItem>
            <MenuItem value='Gold'>Gold</MenuItem>
          </Select>
        </FormControl>
      </div>
      <table style={{ borderRadius: '3px' }}>
        <thead>
          <tr>
            <th style={{ fontWeight: 600 }}>Rank</th>
            <th style={{ fontWeight: 600 }}>User</th>
            <th style={{ fontWeight: 600 }}>MMR</th>
            <th style={{ fontWeight: 600 }}>Wins</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(currentUser => {
            const rank = users.findIndex(u => u.username === currentUser.username) + 1;

            // Determine the rank tier image URL
            let rankImageUrl = '';
            if (currentUser.rankTier === 'Bronze') {
              rankImageUrl = 'https://i.ibb.co/fzv9Yb76/Bronze-3-Rank.png';
            } else if (currentUser.rankTier === 'Silver') {
              rankImageUrl = 'https://i.ibb.co/jv3XJLCC/Silver-3-Rank.png';
            } else if (currentUser.rankTier === 'Gold') {
              rankImageUrl = 'https://i.ibb.co/1Yf8Y8qz/Gold-3-Rank.png';
            }

            return (
              <tr key={currentUser.username}>
                <td>{rank}</td>
                <td style={{ display: 'flex', alignItems: 'center' }}>
                  <img
                    src={rankImageUrl}
                    alt={currentUser.rankTier}
                    className='rank-image'
                    title={currentUser.rankTier}
                    style={{ width: '20px', height: '20px', marginRight: '5px' }}
                  />
                  {currentUser.username}
                </td>
                <td>{currentUser.mmr}</td>
                <td>{currentUser.gameWins}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );

  const renderGraph = () => {
    if (!user) {
      return <p>Please log in to view your MMR graph.</p>;
    }

    // Create x-axis labels based on the length of the user's mmrList
    const labels = user.mmrList.map((_: unknown, index: number) => `Match ${index + 1}`);
    const data = {
      labels,
      datasets: [
        {
          label: `${user.username}'s MMR Over Time`,
          data: user.mmrList,
          fill: false,
          borderColor: 'blue',
          tension: 0.1,
        },
      ],
    };

    return (
      <div>
        <h2 style={{ fontWeight: 400 }}>MMR Over Time</h2>
        <div className='chart-container'>
          <Line data={data} />
        </div>
      </div>
    );
  };

  return (
    <div className='leaderboard_page_wrapper'>
      <div className='leaderboard'>
        <div className='tab-buttons'>
          <Button
            variant='contained'
            size='small'
            onClick={() => setShowGraph(false)}
            sx={{
              'backgroundColor': 'var(--button-background)',
              'marginBottom': '12px',
              '&:hover': {
                backgroundColor: 'var(--button-hover)',
                fontWeight: 500,
              },
            }}>
            Leaderboard
          </Button>
          <Button
            className='btn-mmr-graph'
            variant='contained'
            size='small'
            onClick={() => setShowGraph(true)}
            sx={{
              'backgroundColor': 'var(--button-background)',
              'marginBottom': '12px',
              '&:hover': {
                backgroundColor: 'var(--button-hover)',
              },
            }}>
            MMR Over Time
          </Button>
        </div>
        {showGraph ? renderGraph() : renderLeaderboard()}
      </div>
    </div>
  );
};

export default LeaderboardPage;
