

export const NAV_BY_ROLE = {

    ADMIN: {
        section: 'Opérateur économique',
        items: [
            { to: '/passports',                 label: 'Passeports',        icon: 'list', smLabel:'Passeports' },
            { to: '/habilitation',    label: 'Habilitations',     icon: 'shield', smLabel:'Habilitations' },
           // { to: '/journal',          label: "Journal d'audit",   icon: 'journal', smLabel:'Journal' },
        ],
    },

    AUDITOR: {
        section: 'Contrôle',
        items: [
            { to: '/audit',                 label: 'Passeports',        icon: 'list', smLabel:'Passeports' },
           // { to: '/journal',          label: "Journal d'audit",   icon: 'journal', smLabel:'Journal'},
            { to: '/habilitation/suivi', label: 'Mon habilitation',  icon: 'shield', smLabel:'Habilitation' },
        ],
    },

    TECHNICIAN: {
        section: 'Atelier',
        items: [
            { to: '/atelier',        label: 'Consulter une batterie', icon: 'search', smLabel:'Batterie' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield', smLabel:'Habilitation' },
        ],
    },

    RECYCLER: {
        section: 'Fin de vie',
        items: [
            { to: '/atelier',        label: 'Consulter une batterie', icon: 'search', smLabel:'Batterie' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield', smLabel:'Habilitation' },
        ],
    },

    CONSUMER: {
        section: 'Compte personnel',
        items: [
            { to: '/consulter',        label: 'Consulter une batterie', icon: 'search', smLabel:'Batterie' },
            { to: '/habilitation/suivi', label: 'Mon habilitation',       icon: 'shield', smLabel:'Habilitation' },
        ],
    },
};


export const NAV_FALLBACK = NAV_BY_ROLE.CONSUMER;

export const navFor = (role) => NAV_BY_ROLE[role] ?? NAV_FALLBACK;