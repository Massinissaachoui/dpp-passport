

function ErrorState({icon,title, description, children}){
    return(
    <div role="status" className="flex flex-col items-center text-center gap-3 px-6 py-16">
        <div className={`h-12 w-12 rounded-full grid place-items-center`}>{icon()}</div>
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <p className="text-sm text-ink-muted max-w-md">{description}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
            {children}
        </div>
    </div>
)
}

export default ErrorState