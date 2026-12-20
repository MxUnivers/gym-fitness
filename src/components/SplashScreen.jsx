// Splash affiché pendant le chargement des jeux de données (Redux status === 'loading')
export default function SplashScreen({ message = 'Chargement des données...' }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center py-16" role="status" aria-live="polite">
      <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center animate-pulse mb-4">
        <i className="ri-building-line text-white text-2xl"></i>
      </div>
      <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden mb-3">
        <div className="h-full w-1/2 bg-teal-500 rounded-full animate-[splashslide_1s_ease-in-out_infinite]"></div>
      </div>
      <p className="text-sm text-gray-500 font-medium">{message}</p>
      <style>{`@keyframes splashslide { 0% { transform: translateX(-100%);} 100% { transform: translateX(300%);} }`}</style>
    </div>
  );
}
