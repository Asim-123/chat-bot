import React from 'react';
import { Menu, Headphones, MessageCircle, Clock } from 'lucide-react';

const Header = ({ onMenuClick, chatHistory }) => {
  const messageCount = chatHistory.length;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </button>
          
          <div className="flex items-center space-x-2">
            <Headphones className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">Asim's Customer Support</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <MessageCircle className="h-4 w-4" />
            <span>{messageCount} messages</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-500">Available 24/7</span>
          </div>
        </div>
      </div>
      
      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-2">
          <Clock className="h-3 w-3" />
          <span>Response time: &lt; 2 minutes</span>
        </div>
        <span>Powered by AI Assistant</span>
      </div>
    </header>
  );
};

export default Header; 