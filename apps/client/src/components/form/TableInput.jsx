import { renderInput } from "../../features/passports/renderInput"



export function TableInput({columns, value, onChange, id}){

    
    function handleClick(){
        onChange([...(value ?? []), {}], id)
    }

    function handleDelete(index) {
        onChange(value.filter((_, i) => i !== index), id)
    }

    return(
        <div className={`overflow-x-auto scrollbar-thin scrollbar-thumb-brand-700 py-3`}>
        <table className="w-full text-sm border border-line-soft rounded-lg">
           <thead className="border-b border-line-soft bg-canvas">
                <tr>
                {columns.map(col=>{
                    return(
                        <th key={col.key} className="px-3 py-2 text-left font-semibold text-ink-muted">{col.label}</th>
                    )
                })}
                <th className="px-3 py-2 text-left font-semibold text-ink-muted"><span>Actions</span></th>
                </tr>
           </thead>

           <tbody>
                {value?.map((row, index)=>{
                    return(
                        <tr key={index}>
                            {columns.map(col =>{
                                return(
                                    <td key={col.key} className="px-2 py-1.5 align-center">{renderInput(row[col.key], col, onChange, `${id}.${index}`)}</td>
                                )
                            })}
                            <td className="px-2 py-1.5 align-center">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                                    strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-brand-700 hover:text-brand-900" aria-hidden="true" onClick={()=> handleDelete(index)}>
                                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
                                </svg>
                            </td>
                        </tr>
                    )
                })}
           </tbody>
        </table>
        <button type="button" className="mt-3 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-line bg-surface text-sm font-medium text-brand-700 hover:bg-canvas transition-colors" onClick={handleClick}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
            </svg>
            Ajouter une ligne</button>

    </div>
    )
}