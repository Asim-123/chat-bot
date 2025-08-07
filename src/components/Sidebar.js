import React from 'react';
import { X, Trash2, Phone, Mail, FileText, Clock, Star } from 'lucide-react';

const Sidebar = ({ isOpen, onClose, onClearChat }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="absolute left-0 top-0 h-full w-80 bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Asim's Support Center</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-700">Quick Actions</h3>
              <button
                onClick={onClearChat}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
              >
                <Trash2 className="h-5 w-5" />
                <span>Clear Chat History</span>
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-700">Common Issues</h3>
              <div className="space-y-1">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Order Status & Tracking</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Returns & Refunds</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Account & Billing</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Technical Support</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-700">Contact Options</h3>
              <div className="space-y-1">
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Phone className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-600">Call: 1-800-SUPPORT</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Mail className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-600">Email: support@company.com</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <FileText className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-600">Knowledge Base</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-700">Support Hours</h3>
              <div className="space-y-1">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <Clock className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-600">24/7 AI Support</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  <Star className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-600">Human Support: 9AM-6PM EST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 text-center">
              Asim's Customer Support Bot v1.0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 