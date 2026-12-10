import { useEffect } from "react";
import { Breadcrumb } from "../../components/layout/Breadcrumb";
import { myRequest } from "../../api/requestRole.js";
import { useState } from "react";
import { formatDate } from "../../utils/format.js";
import { ROLE_LABELS } from "../../config/roles.js";
import { REQUEST_STATUS_Style, STATUS_ROLE_REQUEST } from "../../config/status.js";
import { Link } from "react-router-dom";
import { SpinnerIcon } from "../../components/icons/index.jsx";


const BASE =
    'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 ' +
    'text-sm font-medium transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'disabled:cursor-not-allowed disabled:opacity-50'

const BTN_PRIMARY =
    `${BASE} bg-brand-700 text-white hover:bg-slate-700 ` +
    'focus-visible:outline-slate-900 disabled:hover:bg-slate-900'

const BTN_SECONDARY =
    `${BASE} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 ` +
    'focus-visible:outline-slate-400 disabled:hover:bg-white'

function MyRoleRequest(){

    const [request, setRequest] = useState(null)
    const [isLoading, setIsLoading] =useState(false)
    const [error, setError] = useState(null);

    useEffect(()=>{
        setIsLoading(true)
        myRequest()
                .then((data)=>setRequest(data[0]))
                .catch(err=>setError(err.response.message)) 
                .finally(setIsLoading(false))
    }, [])

    return(
        <div>
            <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Ma demande' }]}/>

            {isLoading ? <div className="flex min-h-40 items-center justify-center"><SpinnerIcon /></div> : 
            <div className="mx-auto w-full max-w-xl px-8 py-10">
                {Object.keys(request ?? {}).length === 0 ? 
                    <article className="rounded-xl border border-line-soft bg-surface p-8 flex flex-col gap-6">
                         <h1 className="text-xl font-semibold text-ink">Vous n'avez aucune demande en cours ...</h1>
                         <Link to={"/habilitation/demande"} className={BTN_PRIMARY}>Déposer une demande</Link>
                    </article> :
                error ? <p className="bg-red-700/10 text-red-700 rounded-xl px-3 text-center">{error}</p> :
               <article className="rounded-xl border border-line-soft bg-surface p-8 flex flex-col gap-6">
                    
                    <header className="flex justify-between items-center">
                        <h1 className="text-xl font-semibold text-ink">Demande d'habilitation</h1>
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${REQUEST_STATUS_Style[request?.status]}`}>{STATUS_ROLE_REQUEST[request?.status]}</span>
                    </header>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-1">
                        
                            <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Role demandé</dt>
                            <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">déposé le</dt>

                            <dd className="text-sm text-ink">{ROLE_LABELS[request?.requestedRole]}</dd>
                            <dd className="text-sm text-ink">{formatDate(request?.updatedAt)}</dd>
                    </dl>
                    {request?.status === "PENDING" &&
                        <Link to={"/"} className={BTN_SECONDARY}>Retour à l'acceuil</Link>
                    }
                    {request?.status === "APPROVED" &&
                        <div className="flex flex-col gap-5">
                            <p className="rounded-lg bg-green-50 p-4 text-sm text-green-700">Votre rôle est actif. Reconnectez-vous pour que les nouveaux accès s'appliquent.</p>
                            <Link to={"/"} className={BTN_SECONDARY}>Retour à l'acceuil</Link>
                        </div>
                    }
                    {request?.status === "REJECTED" &&
                        <div>
                            <div className="rounded-lg bg-red-50 p-4 flex flex-col gap-1.5 mb-10">
                                <p className="text-sm font-semibold text-red-900">Motif du refus</p>
                                <p className="text-xs text-red-900">{request?.decisionReason}</p>
                            </div>
                            
                            <div className="flex gap-3">
                                <Link to={"/"} className={BTN_SECONDARY}>Retour</Link>
                                <Link to={"/habilitation/demande"} className={BTN_PRIMARY}>Déposer une nouvelle demande</Link>
                            </div>
                        </div>
                    }
               </article> }
            </div>}
        </div>
    )
}

export default MyRoleRequest