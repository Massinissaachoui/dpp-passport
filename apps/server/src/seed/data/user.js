// src/seed/data/users.js
// Données de test : un utilisateur par rôle, plus quelques cas particuliers à tester.
// Pas de passwordHash ici : il est ajouté dans seed.js (bcrypt).

export const usersData = [
  // ── Un compte par rôle (pour tester le RBAC) ──────────────────────────────
  {
    email: 'admin@dpp.ca',
    firstName: 'Sophie',
    lastName: 'Tremblay',
    role: 'ADMIN',
    isActive: true,
    lastLogin: new Date('2026-10-13T08:15:00Z'),
  },
  {
    email: 'technicien@dpp.ca',
    firstName: 'Karim',
    lastName: 'Belkacem',
    role: 'TECHNICIAN',
    isActive: true,
    lastLogin: new Date('2026-10-12T14:42:00Z'),
  },
  {
    email: 'recycleur@dpp.ca',
    firstName: 'Marc-André',
    lastName: 'Gagnon',
    role: 'RECYCLER',
    isActive: true,
    lastLogin: new Date('2026-10-10T19:05:00Z'),
  },
  {
    email: 'auditeur@dpp.ca',
    firstName: 'Nadia',
    lastName: 'Ouellet',
    role: 'AUDITOR',
    isActive: true,
    lastLogin: new Date('2026-10-09T13:30:00Z'),
  },
  {
    email: 'consommateur@dpp.ca',
    firstName: 'Julien',
    lastName: 'Côté',
    role: 'CONSUMER',
    isActive: true,
    lastLogin: new Date('2026-10-13T21:48:00Z'),
  },

  // ── Cas particuliers (pour tester tes règles) ─────────────────────────────
  {
    // 2e technicien : pour vérifier qu'un technicien ne voit / modifie que ce qu'il doit
    email: 'technicien2@dpp.ca',
    firstName: 'Amélie',
    lastName: 'Bouchard',
    role: 'TECHNICIAN',
    isActive: true,
    lastLogin: new Date('2026-10-11T16:20:00Z'),
  },
  {
    // Compte désactivé (soft delete) : le login doit être REFUSÉ
    email: 'ancien.technicien@dpp.ca',
    firstName: 'Patrick',
    lastName: 'Lavoie',
    role: 'TECHNICIAN',
    isActive: false,
    lastLogin: new Date('2026-06-02T10:00:00Z'),
  },
  {
    // Jamais connecté : lastLogin absent → teste que ton code gère « pas de date »
    email: 'nouveau.consommateur@dpp.ca',
    firstName: 'Léa',
    lastName: 'Nguyen',
    role: 'CONSUMER',
    isActive: true,
  },
  {
    // Majuscules + espaces : teste que lowercase et trim du schéma marchent
    // (doit être enregistré comme « yasmine.haddad@dpp.test »)
    email: '  Yasmine.Haddad@DPP.ca ',
    firstName: '  Yasmine ',
    lastName: 'Haddad',
    role: 'CONSUMER',
    isActive: true,
  },
];