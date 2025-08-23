import React from 'react';

const Input = ({ label, ...props }) => (
  <div className="pm-input-group">
    {label && <label>{label}</label>}
    <input {...props} />
  </div>
);

export default Input;
