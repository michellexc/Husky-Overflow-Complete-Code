import React from 'react';
import { Switch, FormControlLabel, Stack } from '@mui/material';
import useThemeContext from '../../hooks/useThemeContext';

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <Stack>
      <FormControlLabel
        control={
          <Switch
            size='medium'
            checked={theme === 'dark'}
            onChange={toggleTheme}
            sx={{
              '& .MuiSwitch-thumb': {
                backgroundColor: 'var(--text-color)',
              },
              '& .MuiSwitch-track': {
                backgroundColor: 'var(--text-color)',
                opacity: 0.5,
              },
              '& .MuiSwitch-switchBase.Mui-checked': {
                '& .MuiSwitch-thumb': {
                  backgroundColor: 'var(--text-color)',
                },
                '& + .MuiSwitch-track': {
                  backgroundColor: 'var(--text-color)',
                  opacity: 0.7,
                },
              },
            }}
          />
        }
        sx={{ '& .MuiFormControlLabel-label': { fontSize: '12px' }, 'display': 'flex' }}
        label={''}
      />
    </Stack>
  );
};

export default ThemeSwitch;
