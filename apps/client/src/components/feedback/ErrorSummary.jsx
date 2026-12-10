

function ErrorSummary({errors}){
    return(
        <div tabIndex={-1} className="bg-[#FDF2F0] border border-[#E3B5AA] rounded-xl px-5 py-4 flex gap-3 items-start ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-[#B9452A]" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7.5v5" />
                <path d="M12 16.5h.01" />
            </svg>

            <div className="flex flex-col gap-2 min-w-0">
                <h2 className="text-sm font-semibold text-[#8A3520]">{`Publication impossible - ${errors.length} champs à corriger`}</h2>

                <ul className="flex flex-col gap-1 text-sm text-[#8A3520]">
                    {errors.map(err=>{
                        return(
                            <li>{`- ${err}`}</li>
                        )
                    })}
                </ul>

            </div>
        </div>
    )
}

export default ErrorSummary