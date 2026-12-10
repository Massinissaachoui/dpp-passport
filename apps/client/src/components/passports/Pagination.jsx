

function Pagination({limit, page, totalPage, onPageChange, onLimitChange}){
    return(
        <nav className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-8 py-5 text-[13px]">
                    <label className="flex flex-row gap-2 items-center text-ink-muted">
                        Par page
                        <select className="h-7 px-1 min-w-17 border border-line bg-surface rounded-sm"
                        value={limit}
                        onChange={(e)=> onLimitChange(Number(e.target.value))}
                        >
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="30">30</option>
                        </select>
                    </label>

                    <div className="flex flex-row gap-2 items-center">
                        <p className="text-[13px] text-ink-muted tabular-nums">{`Page ${page} sur ${totalPage}`}</p>
                        <button type="button" className="h-9 px-3.5 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink hover:bg-canvas transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-surface"
                            onClick={() => onPageChange(page-1)}
                            disabled = {page === 1}
                        >précédent</button>
                        <button type="button" className="h-9 px-3.5 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink hover:bg-canvas transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-surface"
                            onClick={() => onPageChange(page+1)}
                            disabled = {page === totalPage}
                        >Suivant</button>

                    </div>
                </nav>
    )
}

export default Pagination