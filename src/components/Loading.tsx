export const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-white backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200">
          <div className="animate-spin rounded-full h-12 w-12 md:h-14 md:w-14 border-4 border-emerald-500 border-t-transparent"></div>
        </div>
        <p className="text-xl md:text-2xl text-gray-800 font-bold tracking-wide">
          Loading...
        </p>
      </div>
    </div>
  );
};
