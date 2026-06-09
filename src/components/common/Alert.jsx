import React from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const Alert = ({ type = 'info', message, onClose }) => {
  const types = {
    success: { bg: 'bg-green-50 border-green-500', text: 'text-green-800', icon: FaCheckCircle, iconColor: 'text-green-400' },
    error: { bg: 'bg-red-50 border-red-500', text: 'text-red-800', icon: FaExclamationCircle, iconColor: 'text-red-400' },
    warning: { bg: 'bg-yellow-50 border-yellow-500', text: 'text-yellow-800', icon: FaExclamationCircle, iconColor: 'text-yellow-400' },
    info: { bg: 'bg-blue-50 border-blue-500', text: 'text-blue-800', icon: FaInfoCircle, iconColor: 'text-blue-400' }
  };

  const { bg, text, icon: Icon, iconColor } = types[type];

  return (
    <div className={`${bg} border-l-4 p-4 rounded-r-lg mb-4`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Icon className={`${iconColor} text-xl`} />
          <p className={`${text} font-medium`}>{message}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className={`${text} hover:opacity-75`}><FaTimes /></button>
        )}
      </div>
    </div>
  );
};

export default Alert;