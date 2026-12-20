// ============================================================
// Modèles Backend — 1 modèle par domaine / page
// Chaque page du router consomme un ou plusieurs modèles via l'API.
// Table de correspondance page -> endpoint -> modèle en bas du fichier.
// ============================================================

export type ID = number | string;
export type Status = 'active' | 'inactive' | 'disponible' | 'rupture' | 'confirmée' | 'en attente' | 'annulée' | 'validée' | 'livrée' | 'payée' | 'échouée';

// --- Boutique / Produit / Cart / Shop (admin/shop) ---
export interface Product {
  id: number;
  name: string;
  category: 'équipements' | 'vêtements' | 'compléments' | 'accessoires' | string;
  price: number; // FCFA
  stock: number;
  image: string;
  description: string;
  status: 'disponible' | 'rupture' | string;
}

export interface CartItem extends Pick<Product, 'id' | 'name' | 'price' | 'image' | 'category'> {
  quantity: number;
}

// --- Home (réservation sport) / Admin sports / courses ---
export interface Sport {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
  coaches: string[];
  prices: Record<string, number>; // periodKey -> prix FCFA
}

// Champs EXACTS de src/mocks/courses.ts
export interface Course {
  id: ID;
  name: string;
  coach: string;
  coachId: number;
  gym: string;
  gymId: number;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolled: number;
  type: string;
  status: string;
}

// --- Coach (home + admin/coaches) ---
export interface Coach {
  id: number;
  firstName: string;
  lastName: string;
  specialty: string;
  phone: string;
  email: string;
  gym: string;
  gymId: number;
  photo: string;
  status: 'active' | 'inactive';
  coursesCount: number;
  rating: number;
}

// --- Salle / Multisite ---
// Champs EXACTS des mocks (src/mocks/gyms.ts) : ne pas renommer, sinon la page affiche vide.
export interface Gym {
  id: number;
  name: string;
  location: string;
  capacity: number;
  available: number;
  image: string;
}

// --- Réservation (home calendar + reservation-cart + reservation-detail + admin/reservations + calendar) ---
export interface Reservation {
  id: ID;
  firstName: string;
  lastName: string;
  indicatif?: string;
  phone: string;
  site: string; // nom salle (lié à Gym.name)
  sport: string; // lié à Sport.name
  pack: string; // periodLabel, ex "1 Mois"
  abonnement?: string;
  prixTotal: number;
  price?: number;
  paymentMethod?: string;
  status: 'confirmée' | 'en attente' | 'annulée' | string;
  date: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  notes?: string;
  coach?: string;
  hours?: number;
  type?: 'sport' | 'coach';
}

// --- Commande / Checkout / Payment-success / Admin orders ---
export interface OrderItem {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  status: 'en attente' | 'validée' | 'livrée' | 'annulée' | string;
  orderDate: string;
  deliveryAddress: string;
  deliveryInfo?: string;
  notes?: string;
}

// Champs EXACTS de src/mocks/payments.ts (+ liens optionnels checkout)
export interface Payment {
  id: ID;
  memberId: string;
  memberName: string;
  amount: number;
  method: 'Orange Money' | 'Wave' | 'MTN Mobile Money' | 'Carte' | string;
  status: string;
  date: string;
  transactionId: string;
  gym: string;
  type: string;
  orderId?: string;
  reservationId?: ID;
}

// --- Clients / Membres / Comptes ---
// Champs EXACTS de src/mocks/clients.ts
export interface Client {
  id: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  indicatif?: string;
  site?: string;
  sport?: string;
  abonnement?: string;
  status: string;
  registeredAt?: string;
  lastLogin?: string;
  totalReservations?: number;
  totalSpent?: number;
  photo?: string;
  address?: string;
}

// Champs EXACTS de src/mocks/members.ts
export interface Member {
  id: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gym: string;
  status: string;
  photo: string;
  joinDate: string;
  subscriptionType: string;
}

// Champs EXACTS de src/mocks/subscriptions.ts
export interface Subscription {
  id: ID;
  memberId: ID;
  memberName: string;
  plan: string;
  gym: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: string;
  autoRenew: boolean;
}

// Champs EXACTS de src/mocks/accounts.ts
export interface Account {
  id: ID;
  name: string;
  email: string;
  role: string;
  gym: string;
  status: string;
  lastLogin: string;
  createdAt: string;
}

// --- Événements / Calendrier ---
// Champs EXACTS de src/mocks/events.ts
export interface GymEvent {
  id: ID;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
  spots: number;
  registered: number;
}

// Champs EXACTS de src/mocks/messages.ts
export interface MessageReply {
  id: ID;
  author: string;
  message: string;
  date: string;
}

export interface Message {
  id: ID;
  senderName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  site: string;
  date: string;
  status: string;
  replies: MessageReply[];
}

export interface Statistic {
  label: string;
  value: number;
}

// Réponse API standardisée (backend Express)
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  total?: number;
  message?: string;
}

export interface PaginatedParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
  sort?: 'price_asc' | 'price_desc' | 'name' | 'default';
}

/**
 * Correspondance PAGE -> ENDPOINT BACKEND -> MODÈLE
 * Utilisée pour vérifier que chaque page est bien connectée.
 */
export const PAGE_API_MAP: Record<string, { endpoints: string[]; models: string[] }> = {
  '/': { endpoints: ['/api/sports', '/api/coaches', '/api/products?limit=4', '/api/events', '/api/gyms', '/api/reservations'], models: ['Sport', 'Coach', 'Product', 'GymEvent', 'Gym', 'Reservation'] },
  '/boutique': { endpoints: ['/api/products'], models: ['Product'] },
  '/produit/:id': { endpoints: ['/api/products/:id'], models: ['Product'] },
  '/cart': { endpoints: ['/api/products', '/api/orders'], models: ['CartItem', 'Product', 'Order'] },
  '/reservation-cart': { endpoints: ['/api/reservations'], models: ['Reservation'] },
  '/checkout': { endpoints: ['/api/orders', '/api/payments'], models: ['Order', 'Payment'] },
  '/payment-success': { endpoints: ['/api/payments/:id', '/api/orders/:id'], models: ['Payment', 'Order'] },
  '/reservation/:id': { endpoints: ['/api/reservations/:id'], models: ['Reservation'] },
  '/client/login': { endpoints: ['/api/auth/login'], models: ['Client'] },
  '/client/register': { endpoints: ['/api/auth/register'], models: ['Client'] },
  '/client/profile': { endpoints: ['/api/clients/me', '/api/reservations?mine=1', '/api/orders?mine=1'], models: ['Client', 'Reservation', 'Order'] },
  '/admin': { endpoints: ['/api/statistics'], models: ['Statistic'] },
  '/admin/multisites': { endpoints: ['/api/gyms'], models: ['Gym'] },
  '/admin/members': { endpoints: ['/api/members'], models: ['Member'] },
  '/admin/payments': { endpoints: ['/api/payments'], models: ['Payment'] },
  '/admin/subscriptions': { endpoints: ['/api/subscriptions'], models: ['Subscription'] },
  '/admin/courses': { endpoints: ['/api/courses'], models: ['Course'] },
  '/admin/coaches': { endpoints: ['/api/coaches'], models: ['Coach'] },
  '/admin/sports': { endpoints: ['/api/sports'], models: ['Sport'] },
  '/admin/reservations': { endpoints: ['/api/reservations'], models: ['Reservation'] },
  '/admin/calendar': { endpoints: ['/api/events', '/api/reservations'], models: ['GymEvent', 'Reservation'] },
  '/admin/clients': { endpoints: ['/api/clients'], models: ['Client'] },
  '/admin/messages': { endpoints: ['/api/messages'], models: ['Message'] },
  '/admin/shop': { endpoints: ['/api/products'], models: ['Product'] },
  '/admin/orders': { endpoints: ['/api/orders'], models: ['Order'] },
  '/admin/statistics': { endpoints: ['/api/statistics'], models: ['Statistic'] },
  '/admin/accounts': { endpoints: ['/api/accounts'], models: ['Client'] },
  '/admin/events': { endpoints: ['/api/events'], models: ['GymEvent'] },
  '/contact': { endpoints: ['/api/messages'], models: ['Message'] },
  '/a-propos': { endpoints: ['/api/gyms'], models: ['Gym'] },
};
