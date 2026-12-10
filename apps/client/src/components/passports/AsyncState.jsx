
function AsyncState({ isLoading, error, isEmpty, emptyMessage, children }){
    if(isLoading) return (
            <div role="status" className="py-16 flex flex-col items-center gap-3 text-sm text-ink-muted">
            <div aria-hidden="true"
                className="size-6 rounded-full border-2 border-line border-t-brand-700 motion-safe:animate-spin" />
                Chargement…
            </div>
        )
    if(error) return <p className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">{error}</p>
    if(isEmpty) return <p className="rounded-xl border border-line-soft bg-surface py-16 text-center">{emptyMessage}</p>
    return(children)
}

export default AsyncState