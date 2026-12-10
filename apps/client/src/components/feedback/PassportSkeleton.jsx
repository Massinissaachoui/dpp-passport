function PassportSkeleton() {
    return (
        <div role="status" aria-label="Chargement du passeport"
             className="animate-pulse space-y-6 px-6 py-8">

            {/* en-tête : nom du produit + UPI */}
            <div className="space-y-3">
                <div className="h-6 w-64 rounded bg-slate-200" />
                <div className="h-4 w-40 rounded bg-slate-200" />
            </div>

            {/* sections repliées */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-4">
                    <div className="h-5 w-48 rounded bg-slate-200" />
                </div>
            ))}
        </div>
    )
}

export default PassportSkeleton