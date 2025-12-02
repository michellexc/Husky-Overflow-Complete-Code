import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';
import { Button, FormControlLabel, Switch, TextField } from '@mui/material';
import useAuth from '../../../hooks/useAuth';

/**
 * Renders a signup form with username, password, and password confirmation inputs,
 * password visibility toggle, error handling, and a link to the login page.
 */
const Signup = () => {
  const {
    username,
    password,
    passwordConfirmation,
    showPassword,
    err,
    handleSubmit,
    handleInputChange,
    togglePasswordVisibility,
  } = useAuth('signup');

  return (
    <div className='container'>
      <img
        id='logo_auth'
        src='https://i.ibb.co/hRwMPmJN/huskylogo-black.png'
        alt='husky logo black'
      />
      <h3>Sign up</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          type='text'
          value={username}
          onChange={event => handleInputChange(event, 'username')}
          label='Username'
          required
          className='input-text'
          id='username-input'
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
        <TextField
          type={showPassword ? 'text' : 'password'}
          value={passwordConfirmation}
          onChange={e => handleInputChange(e, 'confirmPassword')}
          label='Confirm password'
          required
          className='input-text'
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
      <Link to='/' className='login-link'>
        Have an account? Login here.
      </Link>
    </div>
  );
};

export default Signup;
