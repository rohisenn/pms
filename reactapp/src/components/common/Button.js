import React from 'react';

const Button = ({ children, onClick, type = 'button', className = '' }) => (
  <button type={type} className={`pm-btn ${className}`} onClick={onClick}>
    {children}
  </button>
);

export default Button;
