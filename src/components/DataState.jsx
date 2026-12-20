// Affichage conditionnel standard respecté sur toutes les pages connectées :
// loading -> Splash | error -> Erreur + Réessayer | empty -> Vide | sinon -> children (données)
import SplashScreen from './SplashScreen';

export default function DataState({ status, error, isEmpty, emptyTitle, emptyText, onRetry, children, loadingMessage }) {
  if (status === 'loading') return <SplashScreen message={loadingMessage} />;
  if (status === 'failed')
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-red-100">
        <i className="ri-error-warning-line text-5xl text-red-400 block mb-3"></i>
        <h3 className="font-bold text-gray-900 mb-1">Erreur de chargement</h3>
        <p className="text-sm text-gray-500 mb-4">{error || 'API injoignable'}</p>
        {onRetry && (
          <button onClick={onRetry} className="px-5 py-2.5 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 cursor-pointer">
            Réessayer
          </button>
        )}
      </div>
    );
  if (isEmpty)
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
        <i className="ri-inbox-line text-5xl text-gray-300 block mb-3"></i>
        <h3 className="font-bold text-gray-900 mb-1">{emptyTitle || 'Aucune donnée'}</h3>
        <p className="text-sm text-gray-500">{emptyText || 'Le jeu de données est vide.'}</p>
      </div>
    );
  return children;
}
