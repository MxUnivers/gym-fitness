// SafeField : affiche TOUJOURS quelque chose dans le champ.
// - Si l'objet / la valeur n'est pas (encore) chargé(e) -> fallback (jamais de vide/crash).
// - Si chargé -> valeur mise en forme.
// Usage : <SafeField value={product?.name} /> ou <SafeField obj={r} k="site" />
import { field } from '../api/safeDisplay';

export function SafeField({ value, obj, k, fallback = '—', prefix = '', suffix = '', className = '' }) {
  const text =
    obj && k
      ? field(obj, k, fallback)
      : value === null || value === undefined || (typeof value === 'string' && value.trim() === '')
        ? fallback
        : String(value);
  return (
    <span className={className}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

// Détail lié : info + détail de la liaison (ex. réservation -> sport/salle).
// Affiche la valeur + un badge vert/rouge selon que la liaison existe dans le référentiel.
export function LinkedDetail({ label, value, referential = [], kind = 'Lien' }) {
  const ok = value && referential.includes(value);
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="flex items-center gap-2">
        <span className="font-medium text-gray-900">{value || '—'}</span>
        <span
          title={ok ? `${kind} vérifié dans le référentiel` : `${kind} hors référentiel`}
          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
        >
          {ok ? 'lié ✔' : 'à vérifier'}
        </span>
      </span>
    </div>
  );
}

export default SafeField;
