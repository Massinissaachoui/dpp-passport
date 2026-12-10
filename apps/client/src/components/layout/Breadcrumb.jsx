import { Link } from "react-router-dom"

export function Breadcrumb({ items }) {
    return (
        <nav aria-label="Fil d'Ariane" className="border-b border-line-soft px-8 py-4 bg-surface">
            <ol className="flex items-center gap-2 text-sm">
                {items.map((item, i) => {
                    const isLast = i === items.length - 1
                    return (
                        <li key={item.label} className="flex items-center gap-2">
                            {isLast ? (
                                <span className="text-ink-muted" aria-current="page">{item.label}</span>
                            ) : (
                                <Link to={item.to} className="text-accent hover:underline font-medium">{item.label}</Link>
                            )}
                            {!isLast && <span className="text-slate-300" aria-hidden="true">/</span>}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}