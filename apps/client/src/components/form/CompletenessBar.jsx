

function CompletenessBar({progress, total}){
 return(
    <section className="sticky top-1 z-10 bg-surface rounded-xl border border-line-soft px-6 py-4 flex flex-col gap-2 ">
        <div className="flex justify-between">
            <h2 className="text-sm font-semibold">Complétude</h2>
            <span className="text-xs text-ink-muted">{`${progress} sections sur ${total} Renseignées`}</span>
        </div>

        <div className="h-2 w-full rounded-full bg-line-soft overflow-hidden">
            <div className={`h-full rounded-full bg-brand-700 transition-[width] duration-300 w-[0%]`} style={{ width: `${(progress*100)/total}%` }}></div>
        </div>

        <p className="text-xs text-ink-muted">Un passeport ne peut etre publié que complet</p>
    </section>
 )
}

export default CompletenessBar