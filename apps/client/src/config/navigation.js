

export const NAV_BY_ROLE = {

    ADMIN: {
        section: 'Opérateur économique',
        items: [
            { to: '/passports',                 label: 'Passeports',        icon: 'list' },
            { to: '/habilitation',    label: 'Habilitations',     icon: 'shield' },
            { to: '/journal',          label: "Journal d'audit",   icon: 'journal' },
        ],
    },

    AUDITOR: {
        section: 'Contrôle',
        items: [
            { to: '/audit',                 label: 'Passeports',        icon: 'list' },
            { to: '/journal',          label: "Journal d'audit",   icon: 'journal' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',  icon: 'shield' },
        ],
    },

    TECHNICIAN: {
        section: 'Atelier',
        items: [
            { to: '/atelier',        label: 'Consulter une batterie', icon: 'search' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield' },
        ],
    },

    RECYCLER: {
        section: 'Fin de vie',
        items: [
            { to: '/atelier',        label: 'Consulter une batterie', icon: 'search' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield' },
        ],
    },

    CONSUMER: {
        section: 'Compte personnel',
        items: [
            { to: '/consulter',        label: 'Consulter une batterie', icon: 'search' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield' },
        ],
    },
};


export const NAV_FALLBACK = NAV_BY_ROLE.CONSUMER;

export const navFor = (role) => NAV_BY_ROLE[role] ?? NAV_FALLBACK;