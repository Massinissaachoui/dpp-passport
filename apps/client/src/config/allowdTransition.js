export const PASSPORT_STATUSES = [
    {
        key: 'Draft',
        label: 'Brouillon',
        hint: 'Modifiable, non visible publiquement.',
        confirmLabel: 'Repasser en brouillon',
    },
    {
        key: 'Active',
        label: 'Actif',
        hint: 'Consultable publiquement. Exige un passeport complet.',
        confirmLabel: 'Publier',
    },
    {
        key: 'Archived',
        label: 'Archivé',
        hint: 'Fin de vie. Consultable, plus modifiable.',
        confirmLabel: 'Archiver',
    },
]

// Qui peut aller où.
export const ALLOWED_TRANSITIONS = {
    Draft:    ['Active', 'Archived'],
    Active:   ['Archived'],
    Archived: [],
}

export const STATUS_ERRORS = {
    403: "Votre rôle ne permet pas ce changement de statut.",
    409: "Le statut a changé depuis l'ouverture de cette fenêtre. Rechargez la page.",
    422: "Des champs obligatoires sont manquants. Complétez le passeport avant de le publier.",
    default: "Le changement n'a pas pu être enregistré. Réessayez dans un instant.",
}