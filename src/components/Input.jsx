import React from 'react';

function Input({ className = '', ...props }) {
  return (
    <input
      className={`
        w-full px-3 py-2 border border-gray-300 rounded-md
        focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
        disabled:bg-gray-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    />
  );
}

export default Input;