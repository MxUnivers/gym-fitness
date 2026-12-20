// Normalisation anti "champ qui ne s'affiche pas" :
// chaque objet reçu de l'API est complété avec des valeurs par défaut
// pour que les pages n'aient jamais de undefined qui casse l'affichage.
import type { Product, Gym, Course, Payment, Client, Member, Subscription, GymEvent, Message, Reservation, Order, Coach, Sport } from './types';

const str = (v: unknown, fb = '—') => (typeof v === 'string' && v.trim() !== '' ? v : fb);
const num = (v: unknown, fb = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export const normalizeProduct = (p: Partial<Product>): Product => ({
  id: num(p.id, 0),
  name: str(p.name, 'Produit sans nom'),
  category: str(p.category, 'équipements'),
  price: num(p.price, 0),
  stock: num(p.stock, 0),
  image: typeof p.image === 'string' ? p.image : '',
  description: str(p.description, 'Aucune description'),
  status: typeof p.stock === 'number' && p.stock <= 0 ? 'rupture' : str(p.status, 'disponible'),
});

export const normalizeGym = (g: Partial<Gym>): Gym => ({
  id: num(g.id, 0),
  name: str(g.name, 'Salle inconnue'),
  location: str((g as Record<string, unknown>).location ?? (g as Record<string, unknown>).address, 'Abidjan'),
  capacity: num(g.capacity, 0),
  available: num(g.available, 0),
  image: typeof g.image === 'string' ? g.image : '',
});

export const normalizeCourse = (c: Partial<Course> & Record<string, unknown>): Course => ({
  id: (c.id as string | number) ?? 0,
  name: str(c.name, 'Cours sans nom'),
  coach: str((c.coach ?? c.coachName) as unknown, 'Coach à assigner'),
  coachId: num((c.coachId as unknown) as number, 0),
  gym: str((c.gym as unknown) as string, 'Salle inconnue'),
  gymId: num((c.gymId as unknown) as number, 0),
  date: str((c.date ?? c.startDate) as unknown, new Date().toISOString().split('T')[0]),
  startTime: str(c.startTime as unknown, '08:00'),
  endTime: str(c.endTime as unknown, '09:00'),
  capacity: num(c.capacity, 20),
  enrolled: num((c.enrolled ?? c.registered) as unknown, 0),
  type: str(c.type ?? (c as Record<string, unknown>).sport, 'Fitness'),
  status: str(c.status, 'scheduled'),
});

export const normalizeReservation = (r: Partial<Reservation> & Record<string, unknown>): Reservation => ({
  id: (r.id as string | number) ?? `RES${Date.now()}`,
  firstName: str((r.firstName ?? String(r.clientName ?? '').split(' ')[1] ?? '') as unknown, 'Client'),
  lastName: str((r.lastName ?? String(r.clientName ?? '').split(' ')[0] ?? '') as unknown, ''),
  indicatif: str(r.indicatif as unknown, '+225'),
  phone: str(r.phone as unknown, '—'),
  site: str((r.site ?? r.gymName ?? r.gym) as unknown, 'FitZone Cocody'),
  sport: str((r.sport ?? r.type) as unknown, 'Musculation'),
  pack: str(r.pack as unknown, '1 Mois'),
  abonnement: str(r.abonnement as unknown, 'Standard'),
  prixTotal: num((r.prixTotal ?? r.amount ?? r.price) as unknown, 0),
  paymentMethod: str(r.paymentMethod as unknown, 'Orange Money'),
  status: str(r.status, 'en attente'),
  date: str(r.date as unknown, new Date().toISOString().split('T')[0]),
  startDate: str((r.startDate ?? r.date) as unknown, new Date().toISOString().split('T')[0]),
  endDate: str((r.endDate ?? r.date) as unknown, new Date().toISOString().split('T')[0]),
  notes: typeof r.notes === 'string' ? r.notes : '',
});

export const normalizeOrder = (o: Partial<Order>): Order => ({
  id: str(o.id, `CMD${Date.now()}`),
  clientName: str(o.clientName, 'Client inconnu'),
  clientEmail: str(o.clientEmail, '—'),
  clientPhone: str(o.clientPhone, '—'),
  items: arr(o.items),
  total: num(o.total, 0),
  paymentMethod: str(o.paymentMethod, 'Orange Money'),
  status: str(o.status, 'en attente'),
  orderDate: str(o.orderDate, new Date().toISOString()),
  deliveryAddress: str(o.deliveryAddress, 'Abidjan'),
  deliveryInfo: typeof o.deliveryInfo === 'string' ? o.deliveryInfo : '',
  notes: typeof o.notes === 'string' ? o.notes : '',
});

export const normalizeEvent = (e: Partial<GymEvent>): GymEvent => ({
  id: (e.id as string | number) ?? 0,
  title: str(e.title, 'Événement'),
  date: str(e.date, new Date().toISOString().split('T')[0]),
  time: str(e.time, '08:00'),
  location: str(e.location, 'FitZone Cocody'),
  description: str(e.description, 'Aucune description'),
  image: typeof e.image === 'string' ? e.image : '',
  category: str(e.category, 'Événement'),
  spots: num(e.spots, 0),
  registered: num(e.registered, 0),
});

export const normalizeMessage = (m: Partial<Message>): Message => ({
  id: (m.id as string | number) ?? 0,
  senderName: str((m.senderName ?? (m as Record<string, unknown>).name) as unknown, 'Anonyme'),
  email: str(m.email, '—'),
  phone: str(m.phone, '—'),
  subject: str(m.subject, '(sans objet)'),
  message: str(((m.message ?? (m as Record<string, unknown>).body) as unknown) as string, ''),
  site: str(m.site, '—'),
  date: str(m.date, new Date().toISOString()),
  status: str(m.status, 'non lu'),
  replies: arr(m.replies),
});

export const normalizeClient = (c: Partial<Client>): Client => ({
  id: (c.id as string | number) ?? 0,
  firstName: str(c.firstName, 'Client'),
  lastName: str(c.lastName, ''),
  email: str(c.email, '—'),
  phone: str(c.phone, '—'),
  indicatif: str(c.indicatif, '+225'),
  site: str(c.site, 'FitZone Cocody'),
  sport: str(c.sport, 'Musculation'),
  abonnement: str(c.abonnement, 'Standard'),
  status: str(c.status, 'actif'),
  registeredAt: str(c.registeredAt, ''),
  lastLogin: str(c.lastLogin, ''),
  totalReservations: num(c.totalReservations, 0),
  totalSpent: num(c.totalSpent, 0),
  photo: typeof c.photo === 'string' ? c.photo : '',
  address: str(c.address, 'Abidjan'),
});

export const normalizeCoach = (c: Partial<Coach>): Coach => ({
  id: num(c.id, 0),
  firstName: str(c.firstName, 'Coach'),
  lastName: str(c.lastName, ''),
  specialty: str(c.specialty, 'Fitness'),
  phone: str(c.phone, '—'),
  email: str(c.email, '—'),
  gym: str(c.gym, 'FitZone Cocody'),
  gymId: num(c.gymId, 0),
  photo: typeof c.photo === 'string' ? c.photo : '',
  status: c.status === 'inactive' ? 'inactive' : 'active',
  coursesCount: num(c.coursesCount, 0),
  rating: num(c.rating, 0),
});

export const normalizeSport = (s: Partial<Sport>): Sport => ({
  id: num(s.id, 0),
  name: str(s.name, 'Sport'),
  icon: str(s.icon, 'ri-run-line'),
  description: str(s.description, ''),
  color: str(s.color, 'teal'),
  coaches: arr<string>(s.coaches),
  prices: (s.prices && typeof s.prices === 'object' ? s.prices : {}) as Record<string, number>,
});

export const normalizeMember = (m: Partial<Member>): Member => ({
  id: (m.id as string | number) ?? 0,
  firstName: str(m.firstName, 'Membre'),
  lastName: str(m.lastName, ''),
  email: str(m.email, '—'),
  phone: str(m.phone, '—'),
  gym: str(m.gym, 'FitZone Cocody'),
  status: str(m.status, 'actif'),
  photo: typeof m.photo === 'string' ? m.photo : '',
  joinDate: str(m.joinDate, ''),
  subscriptionType: str(m.subscriptionType, 'Standard'),
});

export const normalizeSubscription = (s: Partial<Subscription>): Subscription => ({
  id: (s.id as string | number) ?? 0,
  memberId: (s.memberId as string | number) ?? 0,
  memberName: str(s.memberName, 'Membre inconnu'),
  plan: str((s.plan ?? (s as Record<string, unknown>).sport) as unknown, 'Standard'),
  gym: str(s.gym, 'FitZone Cocody'),
  startDate: str(s.startDate, ''),
  endDate: str(s.endDate, ''),
  amount: num(s.amount, 0),
  status: str(s.status, 'actif'),
  autoRenew: Boolean(s.autoRenew),
});

export const normalizePayment = (p: Partial<Payment>): Payment => ({
  id: (p.id as string | number) ?? 0,
  memberId: str(p.memberId, ''),
  memberName: str(p.memberName, 'Membre inconnu'),
  amount: num(p.amount, 0),
  method: str(p.method, 'Orange Money'),
  status: str(p.status, 'en attente'),
  date: str(p.date, new Date().toISOString().split('T')[0]),
  transactionId: str(p.transactionId, ''),
  gym: str(p.gym, 'FitZone Cocody'),
  type: str(p.type, 'Abonnement'),
  orderId: typeof p.orderId === 'string' ? p.orderId : undefined,
  reservationId: p.reservationId,
});
