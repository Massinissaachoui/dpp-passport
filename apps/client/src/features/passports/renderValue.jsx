import { FIELD_KIND } from "../../config/passport_section.js"

const { TEXT, NUMBER, PERCENT, MEASURE, RANGE, BOOLEAN, LINK, LINKS, LIST, TABLE } = FIELD_KIND;

const EMPTY  = '—';
const LOCALE = 'fr-CA';
const NBSP   = ' ';   // espace insécable : le nombre ne se sépare jamais de son unité

const linkClass = 'text-brand-700 hover:underline';

// Dernier segment d'une URL : « …/dossier-technique.pdf » → « dossier-technique.pdf »
const fileName = (url) => url.split('/').pop();

const toLocale = (n) => typeof n === 'number' ? n.toLocaleString(LOCALE) : String(n);

export function renderValue(value, field) {
    const { kind, unit, label, span } = field;
    // Absence de donnée. `== null` attrape null et undefined, et laisse
    // passer 0 et false, qui sont des valeurs déclarées.
    if (value == null || value === '') return EMPTY;
    if (Array.isArray(value) && value.length === 0) return EMPTY;

    switch (kind) {

        case TEXT:
            return String(value);

        case NUMBER:
            return unit ? `${toLocale(value)}${NBSP}${unit}` : toLocale(value);

        case PERCENT:
            return `${toLocale(value)}${NBSP}%`;

        case MEASURE:
            if (value.value == null) return EMPTY;
            return `${toLocale(value.value)}${NBSP}${value.unit ?? ''}`.trim();

        case RANGE:
            if (value.min == null || value.max == null) return EMPTY;
            return `${toLocale(value.min)}${NBSP}${value.unit} à ${toLocale(value.max)}${NBSP}${value.unit}`;

        case BOOLEAN:
            return value ? 'Oui' : 'Non';

        case LINK:
            return (
                <a
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ouvrir le document`}
                    className={linkClass}
                >
                    Consulter
                </a>
            );

        case LINKS:
            return (
                <ul className="flex flex-col gap-1">
                    {value.map((url) => (
                        <li key={url}>
                            <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${linkClass} break-words`}
                            >
                                {fileName(url)}
                            </a>
                        </li>
                    ))}
                </ul>
            );

        case LIST:
            return (
                <ul className="flex flex-col gap-1">
                    {value.map((item) => <li key={item}>{item}</li>)}
                </ul>
            );

        case TABLE:
            return(
                <div className={`overflow-x-auto rounded-lg border border-line-soft`}>
                    <table className="w-full text-sm">
                        <thead className="bg-canvas text-xs uppercase tracking-wide text-ink-muted">
                            {Object.keys(value[0]).map(key =>{
                                return(
                                    <th className="px-4 py-2.5 text-left font-semibold whitespace-nowrap">
                                        {key}
                                    </th>
                                )
                            })}
                        </thead>

                        <tbody>
                            {value.map(line => {
                               return(
                                <tr className="text-left text-sm text-ink font-normal">
                                    {Object.values(line).map(val => {
                                        return(
                                            <td className="px-4 py-2.5 border-b border-line-soft">
                                                {val}
                                            </td>
                                        )
                                    })
                                    }
                                </tr>
                               )
                            })}
                        </tbody>
                </table>
                </div>
            );

        default:
            return EMPTY;
    }
}