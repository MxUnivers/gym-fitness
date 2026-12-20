// Couche Services : 1 service par modèle backend.
// Garantit : API connectée si dispo, sinon mocks avec DONNÉES BIEN LIÉES + NORMALISÉES
// (aucun champ undefined -> aucun champ qui ne s'affiche pas sur les pages).
import { apiGet, apiPost, NoBackendError } from './client';
import { MOCK_LATENCY_MS } from './config';
import type { Product, Sport, Coach, Gym, Reservation, Order, GymEvent, Client, Member, Subscription, Course, Account, Message, Payment, PaginatedParams } from './types';
import {
  normalizeProduct, normalizeGym, normalizeReservation, normalizeOrder,
  normalizeEvent, normalizeClient, normalizeCoach, normalizeSport, normalizePayment,
  normalizeMember, normalizeSubscription, normalizeCourse, normalizeMessage,
} from './normalize';

import { products as mockProducts } from '../mocks/products';
import { sports as mockSports } from '../mocks/sports';
import { coaches as mockCoaches } from '../mocks/coaches';
import { gyms as mockGyms } from '../mocks/gyms';
import { reservations as mockReservations } from '../mocks/reservations';
import { orders as mockOrders } from '../mocks/orders';
import { events as mockEvents } from '../mocks/events';
import { clients as mockClients } from '../mocks/clients';
import { payments as mockPayments } from '../mocks/payments';
import { members as mockMembers } from '../mocks/members';
import { subscriptions as mockSubscriptions } from '../mocks/subscriptions';
import { courses as mockCourses } from '../mocks/courses';
import { messages as mockMessages } from '../mocks/messages';
import { accounts as mockAccounts } from '../mocks/accounts';
import { monthlyRevenue, revenueByGym, subscriptionsByPlan } from '../mocks/statistics';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function withMockLatency<T>(data: T): Promise<T> {
  await delay(MOCK_LATENCY_MS);
  return data;
}

// ---------- Vérification d'intégrité des données liées ----------
export interface LinkCheck {
  ok: boolean;
  errors: string[];
}

export function verifyLinkedData(): LinkCheck {
  const errors: string[] = [];
  const sportNames = new Set((mockSports as unknown as Sport[]).map((s) => s.name));
  const gymNames = new Set((mockGyms as unknown as Gym[]).map((g) => g.name));
  const productIds = new Set((mockProducts as unknown as Product[]).map((p) => p.id));

  for (const r of mockReservations as unknown as Reservation[]) {
    if (r.sport && !sportNames.has(r.sport)) errors.push(`Reservation ${r.id}: sport "${r.sport}" inexistant dans /api/sports`);
    if (r.site && !gymNames.has(r.site)) errors.push(`Reservation ${r.id}: site "${r.site}" inexistant dans /api/gyms`);
  }
  for (const o of mockOrders as unknown as Order[]) {
    for (const it of o.items ?? []) {
      if (!productIds.has(it.productId)) errors.push(`Order ${o.id}: productId ${it.productId} inexistant dans /api/products`);
    }
  }
  return { ok: errors.length === 0, errors };
}

// ---------- Products (/boutique, /produit/:id, /cart, /admin/shop) ----------
export const productsService = {
  async list(params?: PaginatedParams): Promise<Product[]> {
    try {
      const q = new URLSearchParams();
      if (params?.search) q.set('search', params.search);
      if (params?.category) q.set('category', params.category);
      if (params?.sort) q.set('sort', params.sort);
      const suffix = q.toString() ? `?${q.toString()}` : '';
      const raw = await apiGet<Product[]>(`/api/products${suffix}`);
      return (Array.isArray(raw) ? raw : []).map(normalizeProduct);
    } catch (e) {
      if (e instanceof NoBackendError) {
        let data = [...(mockProducts as unknown as Product[])];
        if (params?.category && params.category !== 'Tous') {
          data = data.filter((p) => p.category === params.category!.toLowerCase());
        }
        if (params?.search) {
          const s = params.search.toLowerCase();
          data = data.filter((p) => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
        }
        if (params?.sort === 'price_asc') data.sort((a, b) => a.price - b.price);
        if (params?.sort === 'price_desc') data.sort((a, b) => b.price - a.price);
        if (params?.sort === 'name') data.sort((a, b) => a.name.localeCompare(b.name));
        return withMockLatency(data.map(normalizeProduct));
      }
      throw e;
    }
  },
  async getById(id: number): Promise<Product> {
    try {
      return normalizeProduct(await apiGet<Product>(`/api/products/${id}`));
    } catch (e) {
      if (e instanceof NoBackendError) {
        const found = (mockProducts as unknown as Product[]).find((p) => p.id === Number(id));
        if (!found) throw new Error(`Produit ${id} introuvable`);
        return withMockLatency(normalizeProduct(found));
      }
      throw e;
    }
  },
};

// ---------- Sports + Coaches + Gyms + Events (page Home /) ----------
export const catalogService = {
  async sports(): Promise<Sport[]> {
    try {
      const raw = await apiGet<Sport[]>('/api/sports');
      return (Array.isArray(raw) ? raw : []).map(normalizeSport);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockSports as unknown as Sport[]).map(normalizeSport));
      throw e;
    }
  },
  async coaches(): Promise<Coach[]> {
    try {
      const raw = await apiGet<Coach[]>('/api/coaches');
      return (Array.isArray(raw) ? raw : []).map(normalizeCoach);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockCoaches as unknown as Coach[]).map(normalizeCoach));
      throw e;
    }
  },
  async gyms(): Promise<Gym[]> {
    try {
      const raw = await apiGet<Gym[]>('/api/gyms');
      return (Array.isArray(raw) ? raw : []).map(normalizeGym);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockGyms as unknown as Gym[]).map(normalizeGym));
      throw e;
    }
  },
  async events(): Promise<GymEvent[]> {
    try {
      const raw = await apiGet<GymEvent[]>('/api/events');
      return (Array.isArray(raw) ? raw : []).map(normalizeEvent);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockEvents as unknown as GymEvent[]).map(normalizeEvent));
      throw e;
    }
  },
};

// ---------- Reservations ----------
export const reservationsService = {
  async list(): Promise<Reservation[]> {
    try {
      const raw = await apiGet<Reservation[]>('/api/reservations');
      return (Array.isArray(raw) ? raw : []).map(normalizeReservation);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockReservations as unknown as Reservation[]).map(normalizeReservation));
      throw e;
    }
  },
  async getById(id: string): Promise<Reservation> {
    try {
      return normalizeReservation(await apiGet<Reservation>(`/api/reservations/${id}`));
    } catch (e) {
      if (e instanceof NoBackendError) {
        const found = (mockReservations as unknown as Reservation[]).find((r) => String(r.id) === String(id));
        if (!found) throw new Error(`Réservation ${id} introuvable`);
        return withMockLatency(normalizeReservation(found));
      }
      throw e;
    }
  },
  async create(payload: Partial<Reservation>): Promise<Reservation> {
    try {
      return normalizeReservation(await apiPost<Reservation>('/api/reservations', payload));
    } catch (e) {
      if (e instanceof NoBackendError) {
        const created = { id: `RES${Date.now()}`, date: new Date().toISOString().split('T')[0], status: 'en attente', ...payload } as Reservation;
        return withMockLatency(normalizeReservation(created));
      }
      throw e;
    }
  },
};

// ---------- Orders + Payments (checkout, payment-success, admin/orders) ----------
export const ordersService = {
  async list(): Promise<Order[]> {
    try {
      const raw = await apiGet<Order[]>('/api/orders');
      return (Array.isArray(raw) ? raw : []).map(normalizeOrder);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockOrders as unknown as Order[]).map(normalizeOrder));
      throw e;
    }
  },
  async create(payload: Partial<Order>): Promise<Order> {
    try {
      return normalizeOrder(await apiPost<Order>('/api/orders', payload));
    } catch (e) {
      if (e instanceof NoBackendError) {
        const created = { id: `CMD${Date.now()}`, orderDate: new Date().toISOString(), status: 'en attente', ...payload } as Order;
        return withMockLatency(normalizeOrder(created));
      }
      throw e;
    }
  },
};

export const clientsService = {
  async list(): Promise<Client[]> {
    try {
      const raw = await apiGet<Client[]>('/api/clients');
      return (Array.isArray(raw) ? raw : []).map(normalizeClient);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockClients as unknown as Client[]).map(normalizeClient));
      throw e;
    }
  },
};

export const paymentsService = {
  async list(): Promise<Payment[]> {
    try {
      const raw = await apiGet<Payment[]>('/api/payments');
      return (Array.isArray(raw) ? raw : []).map(normalizePayment);
    } catch (e) {
      if (e instanceof NoBackendError) return withMockLatency((mockPayments as unknown as Payment[]).map(normalizePayment));
      throw e;
    }
  },
};

// ---------- Entités admin restantes : toutes liées à l'API ----------
async function listWithFallback<T, M>(path: string, mocks: M[], normalize: (m: M) => T): Promise<T[]> {
  try {
    const raw = await apiGet<T[]>(path);
    return (Array.isArray(raw) ? raw : []).map((x) => normalize(x as unknown as M));
  } catch (e) {
    if (e instanceof NoBackendError) return withMockLatency((mocks as M[]).map(normalize));
    throw e;
  }
}

export const membersService = {
  list: () => listWithFallback('/api/members', mockMembers as unknown as Member[], normalizeMember),
};
export const subscriptionsService = {
  list: () => listWithFallback('/api/subscriptions', mockSubscriptions as unknown as Subscription[], normalizeSubscription),
};
export const coursesService = {
  list: () => listWithFallback('/api/courses', mockCourses as unknown as Course[], normalizeCourse),
};
export const messagesService = {
  list: () => listWithFallback('/api/messages', mockMessages as unknown as Message[], normalizeMessage),
};
export const accountsService = {
  list: () => listWithFallback('/api/accounts', mockAccounts as unknown as Account[], (m) => m as unknown as Account),
};
export const statisticsService = {
  async summary() {
    try {
      return await apiGet<Record<string, number>>('/api/statistics');
    } catch (e) {
      if (e instanceof NoBackendError) {
        return withMockLatency({
          members: (mockMembers as unknown[]).length,
          reservations: (mockReservations as unknown[]).length,
          monthlyRevenue: (monthlyRevenue as unknown[]).length,
          gyms: (mockGyms as unknown[]).length,
        });
      }
      throw e;
    }
  },
  async monthlyRevenue() {
    return withMockLatency(monthlyRevenue);
  },
  async revenueByGym() {
    return withMockLatency(revenueByGym);
  },
  async subscriptionsByPlan() {
    return withMockLatency(subscriptionsByPlan);
  },
};
