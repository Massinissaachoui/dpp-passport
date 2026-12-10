export function LockIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="bg-slate-100 text-slate-500 border-slate-200">
            <rect x="4.5" y="10.5" width="15" height="9.5" rx="2" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            <circle cx="12" cy="15" r="1.1" fill="currentColor" stroke="none" />
        </svg>
    )
}

export function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="bg-slate-100 text-slate-500 border-slate-200">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.2 15.2 20 20" />
        </svg>
    )
}

export function WarningIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="border-red-200 text-red-600 bg-red-50">
            <path d="M12 4.2 20.8 19.8H3.2Z" />
            <path d="M12 10v4" />
            <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
        </svg>
    )
}

export function CloseIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
            <path d="M6 6 18 18M18 6 6 18" />
        </svg>
    )
}

export function SpinnerIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-7 w-7 animate-spin">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" className="opacity-25" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    )
}

export function ExternalLinkIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
             className="h-3.5 w-3.5">
            <path d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5" />
            <path d="M15 3h6v6" />
            <path d="M21 3 10.5 13.5" />
        </svg>
    )
}