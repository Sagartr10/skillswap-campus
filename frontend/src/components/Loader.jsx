import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
    );
  }
  return (
    <div className="flex justify-center my-4">
      <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
    </div>
  );
};

export default Loader;
