import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-3">
            &copy; {new Date().getFullYear()} Facialysis. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <a
              href="/privacy-policy.html"
              className="text-gray-400 hover:text-gold-400 transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="/terms-of-service.html"
              className="text-gray-400 hover:text-gold-400 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};