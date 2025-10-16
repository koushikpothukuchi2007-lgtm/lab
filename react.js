import React, { useState } from 'react';

const EmailPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [password, setPassword] = useState('');
  const [formValid, setFormValid] = useState(false);

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email.');
      return false;
    } else {
      setEmailError('');
      return true;
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const isEmailValid = validateEmail(value);
    setFormValid(isEmailValid && password.length > 0);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setFormValid(validateEmail(email) && value.length > 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formValid) {
      alert('Form submitted!');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email:</label><br />
        <input type="email" value={email} onChange={handleEmailChange} />
        {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
      </div>
      <div>
        <label>Password:</label><br />
        <input type="password" value={password} onChange={handlePasswordChange} />
      </div>
      <button type="submit" disabled={!formValid}>Submit</button>
    </form>
  );
};

export default EmailPasswordForm;
