const LoadingIndicator = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-md z-50 transition-opacity">
      <div className="flex flex-col items-center gap-4 p-6 rounded-2xl glass-card">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 animate-pulse"></div>
        </div>
        <span className="text-sm font-medium text-slate-300 tracking-wider animate-pulse">
          Authenticating...
        </span>
      </div>
    </div>
  );
};

export default LoadingIndicator;