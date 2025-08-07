import React from 'react';
import { Headphones, User, AlertCircle } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';
  const isError = message.isError;
  
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex items-start space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
          {isError ? (
            <AlertCircle className="h-5 w-5 text-red-600" />
          ) : (
            <Headphones className="h-5 w-5 text-blue-600" />
          )}
        </div>
      )}
      
      <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${
        isUser 
          ? 'bg-blue-600 text-white rounded-l-lg rounded-tr-lg' 
          : isError
            ? 'bg-red-50 text-red-800 border border-red-200 rounded-lg'
            : 'bg-gray-100 text-gray-900 rounded-r-lg rounded-tl-lg'
      } px-4 py-2`}>
        <div className="text-sm whitespace-pre-wrap break-words">
          {message.text}
        </div>
        <div className={`text-xs mt-1 ${
          isUser ? 'text-blue-100' : isError ? 'text-red-600' : 'text-gray-500'
        }`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="h-5 w-5 text-white" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble; 