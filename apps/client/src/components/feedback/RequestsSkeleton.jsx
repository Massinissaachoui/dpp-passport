

function RequestsSqueleton(){
    return(
        <div role="status" aria-label="Chargement des demandes"
             className="animate-pulse space-y-6 px-6 py-8">
            
            <div className="space-y-3">
                <div className="h-6 w-64 rounded bg-slate-200" />
                <div className="h-4 w-40 rounded bg-slate-200" />
            </div>

            <table className="w-full">
                <thead className="h-4">
                    <tr>
                        {[0,1,2,3,4].map((i)=>{
                            return(
                                <th key={i} className="text-left p-3"><div className="h-6 w-48 rounded-md bg-slate-200" /></th>
                            )
                        })}
                    </tr>
                </thead>

                <tbody>
                    {[0,1,2,3,4].map((i)=>{
                        return(
                            <tr className="h-10 ">
                            {[0,1,2,3,4].map((i)=>{
                                return(
                                    <td className="p-3"><div className="h-10 w-48 rounded-md bg-slate-200" /></td>
                                )
                            })}
                        </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default RequestsSqueleton