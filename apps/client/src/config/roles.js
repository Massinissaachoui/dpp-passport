
export const ROLE_LABELS = {
    OPERATOR:   "Opérateur économique",
    TECHNICIAN: "Technicien",
    RECYCLER:   "Recycleur",
    AUDITOR:    "Auditeur",
    ADMIN:      "Administration",
    CONSUMER:   "Compte personnel"
};

export const ROLES = [
    {
        key: 'ADMIN',
        label: 'Opérateur économique',
        hint: 'Crée et met à jour les passeports des produits qu\'il met sur le marché.',
    },
    {
        key: 'RECYCLER',
        label: 'Recycleur',
        hint: 'Consulte la composition et consigne les opérations de fin de vie.',
    },
    {
        key: 'TECHNICIAN',
        label: 'Technicien',
        hint: 'Consulte les données techniques et consigne les interventions.',
    },
    {
        key: 'AUDITOR',
        label: 'Autorité de surveillance',
        hint: 'Accès complet en lecture, à des fins de contrôle réglementaire.',
    },
]