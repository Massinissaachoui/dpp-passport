// src/utils/format.js
//
// Mise en forme des dates et des nombres. Une seule locale pour tout le
// projet : si elle change un jour, elle change ici et nulle part ailleurs.

export const LOCALE = 'fr-CA';

const EMPTY = '—';

// Les dates arrivent de MongoDB à minuit UTC. Sans `timeZone: 'UTC'`, un
// navigateur à Montréal les recule de cinq heures et affiche la veille :
// « 2026-11-01 » devient « 31 oct. 2026 ». Toutes les dates du projet
// passent donc par ici.
const DATE_OPTIONS = {
    day:      'numeric',
    month:    'short',
    year:     'numeric',
    timeZone: 'UTC',
};

const DATE_OPTIONS_2 = {
    day:      'numeric',
    month:    'numeric',
    year:     'numeric',
    timeZone: 'UTC',
};

// Secondes contenues dans chaque unité, de la plus grande à la plus petite.
const UNITS = [
    ['year',   365 * 24 * 3600],
    ['month',   30 * 24 * 3600],
    ['day',          24 * 3600],
    ['hour',              3600],
    ['minute',              60],
];

const relativeFormatter = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' });

// Accepte une chaîne ISO, un Date, ou rien. Renvoie null si la valeur
// n'est pas une date exploitable — à l'appelant d'afficher le tiret.
const toDate = (value) => {
    if (value == null) return null;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

/** « 1 nov. 2026 » */
export function formatDate(value) {
    const date = toDate(value);
    return date ? date.toLocaleDateString(LOCALE, DATE_OPTIONS) : EMPTY;
}

export function formatDateForInput(value) {
    const date = toDate(value);
    return date ? date.toLocaleDateString(LOCALE, DATE_OPTIONS_2) : EMPTY;
}

/** « il y a 3 jours », « hier », « aujourd'hui » */
export function formatRelative(value, from = new Date()) {
    const date = toDate(value);
    if (!date) return EMPTY;

    const seconds = (date - from) / 1000;

    for (const [unit, size] of UNITS) {
        if (Math.abs(seconds) >= size) {
            return relativeFormatter.format(Math.round(seconds / size), unit);
        }
    }
    // Moins d'une minute d'écart : « aujourd'hui » plutôt qu'un compte de secondes.
    return relativeFormatter.format(0, 'day');
}

/** « 1 300 » — séparateur de milliers français (espace fine insécable) */
export function formatNumber(value) {
    return typeof value === 'number' ? value.toLocaleString(LOCALE) : String(value);
}