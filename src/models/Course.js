// MODEL Course — mocks/courses.ts
const FIELDS = ['id', 'name', 'coach', 'coachId', 'gym', 'gymId', 'date', 'startTime', 'endTime', 'capacity', 'enrolled', 'type', 'status'];
const REQUIRED = ['name', 'coach', 'date'];
const DEFAULTS = { coachId: 0, gym: 'FitZone Cocody', gymId: 0, startTime: '08:00', endTime: '09:00', capacity: 20, enrolled: 0, type: 'Fitness', status: 'scheduled' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.name) errors.push('Champ requis manquant: name');
  if (!o.partial && !obj.coach) errors.push('Champ requis manquant: coach');
  return errors;
}
module.exports = { name: 'Course', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
