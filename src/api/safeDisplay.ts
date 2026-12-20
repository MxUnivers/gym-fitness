// Helpers d'affichage sûrs : prennent le champ dans l'objet,
// et affichent quand même une donnée (fallback) si l'objet n'est pas chargé.
// Évite les cases vides / crash quand l'API répond partiellement.
export const field = <T,>(obj: T | null | undefined, key: keyof T, fallback = '—'): string => {
  if (!obj) return fallback;
  const v = obj[key] as unknown;
  if (v === null || v === undefined) return fallback;
  if (typeof v === 'string' && v.trim() === '') return fallback;
  if (typeof v === 'number' && !Number.isFinite(v)) return fallback;
  return String(v);
};

export const money = (v: unknown): string => {
  if (typeof v !== 'number' || !Number.isFinite(v)) return '—';
  return `${v.toLocaleString('fr-FR')} FCFA`;
};

// Détail lié : ex. reservation -> sport + salle, avec badge de liaison.
export interface LinkBadge {
  ok: boolean;
  label: string;
}

export function checkLinked(
  value: string | undefined,
  referential: string[],
  kind: string,
): LinkBadge {
  if (!value || value === '—') return { ok: false, label: `${kind} non renseigné` };
  if (referential.includes(value)) return { ok: true, label: `${kind} lié ✔` };
  return { ok: false, label: `${kind} "${value}" sans référentiel` };
}
