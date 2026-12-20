// Seed avec les CHAMPS EXACTS des mocks frontend (source de vérité).
// Si un champ manque ici, la page l'affichera vide -> on garde les mêmes clés.
module.exports = {
  gyms: [
    { id: 1, name: 'FitZone Cocody', location: 'Cocody, Abidjan', capacity: 50, available: 35, image: '' },
    { id: 2, name: 'PowerGym Plateau', location: 'Plateau, Abidjan', capacity: 40, available: 28, image: '' },
    { id: 3, name: 'Elite Fitness Marcory', location: 'Marcory, Abidjan', capacity: 60, available: 42, image: '' },
    { id: 4, name: 'BodyShape Yopougon', location: 'Yopougon, Abidjan', capacity: 45, available: 30, image: '' },
  ],
  sports: [
    { id: 1, name: 'Musculation', icon: 'ri-boxing-line', description: 'Entraînement avec poids et machines', color: 'teal', coaches: ['Kouadio Jean'], prices: { '1_jour': 3000, '1_mois': 45000, '1_an': 320000 } },
    { id: 2, name: 'Yoga & Pilates', icon: 'ri-mental-health-line', description: 'Flexibilité et bien-être', color: 'emerald', coaches: ['Aminata Touré'], prices: { '1_jour': 2500, '1_mois': 38000 } },
    { id: 3, name: 'Cardio Training', icon: 'ri-heart-pulse-line', description: 'Endurance', color: 'red', coaches: ['Fatou Koné'], prices: { '1_jour': 2000, '1_mois': 35000 } },
  ],
  coaches: [
    { id: 1, firstName: 'Aminata', lastName: 'Touré', specialty: 'Yoga & Pilates', phone: '+225 07 12 34 56 78', email: 'aminata.toure@gymmanager.ci', gym: 'FitZone Cocody', gymId: 1, photo: '', status: 'active', coursesCount: 12, rating: 4.8 },
    { id: 2, firstName: 'Kouadio', lastName: 'Jean', specialty: 'Musculation & CrossFit', phone: '+225 07 23 45 67 89', email: 'kouadio.jean@gymmanager.ci', gym: 'PowerGym Plateau', gymId: 2, photo: '', status: 'active', coursesCount: 18, rating: 4.9 },
  ],
  products: [
    { id: 1, name: 'Tapis de Yoga Premium', category: 'équipements', price: 25000, stock: 15, image: '', description: 'Tapis antidérapant 6mm', status: 'disponible' },
    { id: 2, name: 'Haltères Réglables 20kg', category: 'équipements', price: 45000, stock: 8, image: '', description: '5 à 20kg', status: 'disponible' },
    { id: 15, name: 'Créatine Monohydrate', category: 'compléments', price: 20000, stock: 0, image: '', description: '500g', status: 'rupture' },
  ],
  events: [
    { id: 1, title: 'Marathon de Fitness Abidjan', date: '2026-05-15', time: '06:00 - 12:00', location: 'FitZone Cocody', description: 'Marathon annuel', image: '', category: 'Compétition', spots: 50, registered: 32 },
  ],
  reservations: [
    { id: 'RES001', firstName: 'Jean', lastName: 'Kouassi', indicatif: '+225', phone: '07 12 34 56 78', site: 'FitZone Cocody', sport: 'Musculation', pack: '1 Mois', abonnement: 'Standard', prixTotal: 45000, paymentMethod: 'Orange Money', status: 'confirmée', date: '2026-04-20', startDate: '2026-04-20', endDate: '2026-05-20', notes: '' },
  ],
  orders: [
    { id: 'CMD001', clientName: 'Jean Kouassi', clientEmail: 'jean.kouassi@email.com', clientPhone: '+225 07 12 34 56 78', items: [{ productId: 1, name: 'Tapis de Yoga Premium', quantity: 1, price: 25000 }], total: 25000, paymentMethod: 'Orange Money', status: 'en attente', orderDate: '2026-04-24T10:30:00', deliveryAddress: 'Cocody, Abidjan', deliveryInfo: '', notes: '' },
  ],
  clients: [
    { id: 'CLI001', firstName: 'Jean', lastName: 'Kouassi', email: 'jean.kouassi@email.com', phone: '+225 07 12 34 56 78', indicatif: '+225', site: 'FitZone Cocody', sport: 'Musculation', abonnement: 'Standard', status: 'actif', registeredAt: '2026-01-15', lastLogin: '2026-04-23', totalReservations: 8, totalSpent: 360000, photo: '', address: 'Cocody, Abidjan' },
  ],
  members: [
    { id: 'MEM001', firstName: 'Jean', lastName: 'Kouassi', email: 'jean.kouassi@email.com', phone: '+225 07 12 34 56 78', gym: 'FitZone Cocody', status: 'actif', photo: '', joinDate: '2024-06-15', subscriptionType: 'Premium' },
  ],
  subscriptions: [
    { id: 'SUB001', memberId: 'MEM001', memberName: 'Jean Kouassi', plan: 'Premium', gym: 'FitZone Cocody', startDate: '2024-12-15', endDate: '2025-03-15', amount: 50000, status: 'actif', autoRenew: true },
  ],
  courses: [
    { id: 1, name: 'Yoga Matinal', coach: 'Aminata Touré', coachId: 1, gym: 'FitZone Cocody', gymId: 1, date: '2024-01-15', startTime: '07:00', endTime: '08:00', capacity: 20, enrolled: 15, type: 'Yoga', status: 'scheduled' },
  ],
  payments: [
    { id: 'PAY001', memberId: 'MEM001', memberName: 'Jean Kouassi', amount: 50000, method: 'Orange Money', status: 'complété', date: '2024-12-15', transactionId: 'OM-2024-12-15-001', gym: 'FitZone Cocody', type: 'Abonnement Premium' },
  ],
  messages: [
    { id: 'MSG001', senderName: 'Jean Kouassi', email: 'jean.kouassi@email.com', phone: '+225 07 12 34 56 78', subject: 'Question sur les horaires', message: 'Horaires week-end ?', site: 'FitZone Cocody', date: '2026-04-24T09:30:00', status: 'non lu', replies: [] },
  ],
  accounts: [
    { id: 1, name: 'Kouadio Jean', email: 'jean.kouadio@gymmanager.ci', role: 'Super Admin', gym: 'Toutes les salles', status: 'Actif', lastLogin: '2024-01-15 14:30', createdAt: '2023-01-10' },
  ],
};
