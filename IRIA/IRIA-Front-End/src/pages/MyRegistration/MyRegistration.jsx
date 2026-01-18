import React from 'react';
import { Link } from 'react-router-dom';

export function MyRegistration() {
  return (
    <div>
      <h1>My Registration</h1>
      <p>Here you can manage your registration details.</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}
