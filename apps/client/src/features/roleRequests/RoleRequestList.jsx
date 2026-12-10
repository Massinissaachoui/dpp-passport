import { useEffect, useRef, useState } from "react"
import { Breadcrumb } from "../../components/layout/Breadcrumb"
import { requestList} from "../../api/requestRole.js"
import { ExternalLinkIcon } from "../../components/icons/index.jsx"
import { formatDate } from "../../utils/format.js"
import RejectRequestRoleDialog from "./RejectRequestRoleDialog.jsx"
import RequestsSqueleton from "../../components/feedback/RequestsSkeleton.jsx"
import { decide } from "../../api/requestRole.js"
import {STATUS_ROLE_REQUEST} from "../../config/status.js"

const FILTER_BASE =
    'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2'

const FILTER_ACTIVE =
    `${FILTER_BASE} bg-accent text-white focus-visible:outline-accent`

const FILTER_IDLE =
    `${FILTER_BASE} border border-line-soft text-ink-muted hover:bg-canvas focus-visible:outline-slate-400`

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


function RoleRequestList(){

    const [statusFilter, setStatusFilter] = useState("PENDING");
    const [roleRequestList, setRoleRequestList] = useState([]);
    const [requestToReject, setRequestToReject] = useState({});
    const [requestToApprove, setRequestToApprove] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const dialogref = useRef(null);

    function fetchRequestList(statusFilter){
        setIsLoading(true)
        requestList(statusFilter)
                    .then(setRoleRequestList)
                    .catch()
                    .finally(()=>setIsLoading(false))
    }

    useEffect(()=>{
        fetchRequestList(statusFilter);
        
    },[statusFilter])

    function handleReject(){
        dialogref.current.showModal()
    }

    function handleApproved(){
                setIsSubmitting(true);
                decide(requestToApprove._id,{status:"APPROVED"})
                                            .then(()=>{
                                                fetchRequestList()
                                            })
                                            .catch((err)=>{
        
                                                switch(err.status){
                                                    case 409: 
                                                            fetchRequestList(); 
                                                            break;
                                                    case 403:
                                                            setSubmitError("Vous n'avez pas les droits pour cette action.") 
                                                            break;
                                                    case 404:
                                                            fetchRequestList();
                                                            break;
                                                    default:
                                                            setSubmitError("La décision n'a pas pu être enregistrée. Réessayez.")
        
                                                }
                                            })
                                            .finally(()=>{setIsSubmitting(false)})
        
    }
   

    return(
        
        <div>

            <RejectRequestRoleDialog ref={dialogref} rolerequest={requestToReject} onSuccess={fetchRequestList}/>

            <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Habilitations' }]} />
            {isLoading ? <RequestsSqueleton/> :
            <div className="mx-atuo w-full max-w-6xl px-8 flex flex-col gap-6 pt-5">
                <header>
                    <h1 className="text-xl font-semibold text-ink">Habilitations</h1>
                    <p className="text-ink-muted text-xs mt-1">Examinez les demandes de rôle et accordez les accès</p>
                </header>

                <div className="flex flex-wrap gap-2">
                            {Object.keys(STATUS_ROLE_REQUEST).map((key,i)=>{
                                return(
                                    <button type="button" key={i} className={statusFilter === key ? FILTER_ACTIVE : FILTER_IDLE} onClick={()=>setStatusFilter(key)}>
                                        {STATUS_ROLE_REQUEST[key]} 
                                    </button> //renvoir les noms pour les filtres ...
                                )
                            })}
                </div>
                {submitError && <p className="text-sm align-center text-red-700 px-3 py-1.5 bg-red-700/10 rounded-md">{submitError}</p>}
                <div className="overflow-x-auto rounded-xl border border-line-soft bg-surface">

                    <table className="w-full min-w-[880px] border-collapse text-sm">
                        <thead className="bg-canvas">
                            <tr>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">demandeur</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">rôle</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">organisation</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">déposée le</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">{statusFilter === "PENDING" ? "action" : "statut"}</th>
                            </tr>
                        </thead>
                        {roleRequestList.length === 0 ?<tr><td className="text-center py-4 text-ink-muted font-semibold w-full" colSpan={5}>Aucune demande en cours ...</td></tr> :
                        <tbody className="border-t border-line-soft">
                            {roleRequestList.map((request,i) =>{
                                return(
                                    <tr key={i} className="border-b border-line-soft">
                                        <td className="px-4 py-4 align-top">
                                            <span className=" block text-ink font-semibold">{`${request?.userId?.firstName} ${request?.userId?.lastName}`}</span>
                                            <span className="block text-ink-muted text-xs">{request?.userId?.email}</span>
                                        </td>
                                        <td className="px-4 py-4 align-top"><span className="rounded-full inline-flex bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">{request?.requestedRole}</span></td>
                                        <td className="px-4 py-4 align-top">
                                            <a className="block text-accent hover:underline font-semibold flex gap-2 items-center" href={request?.documentUrl}><ExternalLinkIcon/> <span>Document justificatif</span></a>
                                        </td>
                                        <td className="px-4 py-4 align-top"><span className="text-ink-muted">{formatDate(request?.createdAt)}</span></td>
                                        <td className="px-4 py-4 align-top">
                                            {statusFilter !== "PENDING" ? <span className={`${statusFilter === "APPROVED" ? "bg-green-700/10 text-green-700" : "text-red-700 bg-red-700/10"} rounded-full px-3.5 py-1.5 font-medium`}>{STATUS_ROLE_REQUEST[statusFilter]}</span> : 
                                                <div className="inline-flex gap-2">
                                                        <button className={BTN_SECONDARY} onClick={()=>{setRequestToReject(request); handleReject()}} disabled={isSubmitting}>Refuser</button>
                                                        <button className={BTN_PRIMARY} onClick={()=>{setRequestToApprove(request); handleApproved()}} disabled={isSubmitting}>{isSubmitting ? "Approbation en cours..." : "Approuver"}</button>
                                                </div>
                                            }
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                        }
                    </table>
                
                </div>


            </div>
            }
        </div>
    )
}

export default RoleRequestList