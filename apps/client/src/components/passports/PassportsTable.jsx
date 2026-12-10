import { STATUS_LABELS, STATUS_STYLES} from "../../config/status";
import { Link } from "react-router-dom";
import {formatDate} from "../../utils/format.js"

function PassportsTable({rows}){
    return(
    <table className="border border-line-soft bg-surface rounded-xl overflow-hidden overflow-x-auto w-full">
                    <thead className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        <tr>
                            <th scope="col" className="px-5 py-3 text-left">identifiant unique</th>
                            <th scope="col" className="px-5 py-3 text-left">désignation</th>
                            <th scope="col" className="px-5 py-3 text-left">statut</th>
                            <th scope="col" className="px-5 py-3 text-right">version</th>
                            <th scope="col" className="px-5 py-3 text-left">modifié le</th>
                            <th scope="col" className="px-5 py-3 text-left">action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows?.map(p => {
                            return(
                                <tr key={p?._id} className="border-t border-line-soft">
                                    <td className="px-5 py-3.5  text-sm font-mono text-ink font-medium ">{p?.identification?.upi}</td> 
                                    <td className="px-5 py-3.5 text-sm text-ink ">{p?.product?.[0]?.name}</td>  
                                    <td className="px-5 py-3.5 text-sm"><span className={`${STATUS_STYLES[p?.status]} inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium`}>{STATUS_LABELS[p?.status]}</span></td> 
                                    <td className="px-5 py-3.5 text-sm text-right tabular-nums text-ink-muted">{p?.version}</td> 
                                    <td className="px-5 py-3.5 text-sm text-ink-muted">{formatDate(p?.updatedAt)}</td> 
                                    <td className="px-5 py-3.5 text-sm"><Link className="text-brand-700 font-medium hover:text-brand-900 transition-colors" to={`/passports/${p?._id}`}>Consulter</Link></td>       
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
    )
}

export default PassportsTable