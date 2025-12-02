import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';
import { Button, FormControlLabel, Switch, TextField } from '@mui/material';
import useAuth from '../../../hooks/useAuth';

/**
 * Renders a login form with username and password inputs, password visibility toggle,
 * error handling, and a link to the signup page.
 */
const Login = () => {
  const {
    username,
    password,
    showPassword,
    err,
    handleSubmit,
    handleInputChange,
    togglePasswordVisibility,
  } = useAuth('login');

  return (
    <div className='parent_div'>
      <div className='container'>
        <img
          id='logo_auth'
          src='https://i.ibb.co/hRwMPmJN/huskylogo-black.png'
          alt='husky logo black'
        />
        <h3>Sign in</h3>
        <form onSubmit={handleSubmit}>
          <TextField
            value={username}
            onChange={event => handleInputChange(event, 'username')}
            label='Username'
            className='input-text'
          />
          <TextField
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={event => handleInputChange(event, 'password')}
            label='Password'
            required
            className='input-text'
            id='password-input'
          />
          <FormControlLabel
            control={
              <Switch checked={showPassword} onChange={togglePasswordVisibility} size='medium' />
            }
            label='Show Password'
            sx={{ mb: 2 }}
          />
          <Button variant='contained' type='submit' className='login-button'>
            Submit
          </Button>
        </form>
        {err && <p className='error-message'>{err}</p>}
        <Link to='/signup' className='signup-link'>
          Don&apos;t have an account? Sign up here.
        </Link>
      </div>
    </div>
  );
};

export default Login;
