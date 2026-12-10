import { Link, useParams, useLocation} from "react-router-dom";
import { STATUS_LABELS, STATUS_STYLES } from "../../config/status.js";
import { useEffect, useState } from "react";
import { getPassport } from "../../api/passports.js";
import {PASSPORT_SECTIONS, SOH_LEVELS, PASSPORT_VIEW} from "../../config/passport_section.js"
import Field from "../../components/Field.jsx";
import getByPath from "../../utils/getByPath.js";
import { renderValue } from "./renderValue.jsx";
import { formatDate, formatRelative } from "../../utils/format.js";
import {EVENT_STYLES} from "../../config/eventStyle.js"
import { useRef } from "react";
import StatusDialog from "./StatusDialog.jsx";
import { can } from "../../config/permissions.js";
import { useAuth } from "../../context/AuthContext.jsx";
import AddEventDialog from "./AddEventDialog.jsx";

const btnBase = "inline-flex items-center sm:gap-2 h-10 rounded-lg text-sm transition-colors justify-center ";
const tabBase = "py-3 px-0.5 border-b-2 text-sm whitespace-nowrap transition-colors";
const tabActive   = `${tabBase} border-brand-700 text-brand-700 font-semibold`;
const tabInactive = `${tabBase} border-transparent text-ink-muted font-medium hover:text-ink`;

function PassportDetail(){
    const {id} = useParams();
    const [passport, setPassport] = useState({});
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const dialogRef = useRef(null);
    const eventDialogRef = useRef(null)

    const {user} = useAuth();

    const {hash} = useLocation();
    const activeId = hash ? hash.slice(1) : PASSPORT_SECTIONS[0].id

    const sohEvents = (passport?.lifecycleEvents ?? []).filter(e => e.stateOfHealth != null);
    const lastSoh = sohEvents.length  ? [...sohEvents].sort((a,b)=> new Date(b.date) - new Date(a.date))[0].stateOfHealth : null;

    function fetchPassport(){
        getPassport(id)   
                    .then(setPassport)
                    .catch((err)=>setError(err.response?.data?.message ?? "Impossible de joindre le serveur. Vérifiez votre connexion."))
                    .finally(()=>setIsLoading(false))
    }

    useEffect(()=>{
        setIsLoading(true)
        fetchPassport()
                    
    }, [])

    function openDialog(){
        dialogRef.current.showModal();
    }

    function closeDialog(){
        dialogRef.current.close();
    }

    function openEventDialog(){
        eventDialogRef.current.showModal();
    }

    function closeEventDialog(){
        eventDialogRef.current.close();
    }


    if(error) return <p className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800 mt-5 text-center">{error}</p>
    if (isLoading) return (
        <div role="status" className="flex flex-col items-center gap-3 text-sm text-ink-muted min-h-screen justify-center">
            <div aria-hidden="true"
                className="size-6 rounded-full border-2 border-line border-t-brand-700 motion-safe:animate-spin" />
                Chargement…
        </div>
        
    )
    return(
        <div className="flex flex-col">
            <AddEventDialog ref={eventDialogRef} closeDialog={closeEventDialog} title={passport?.productId?.name} upi={passport?.identification?.upi} id={passport?.id} onSuccess={fetchPassport}/>
            <StatusDialog ref={dialogRef} upi={passport?.identification?.upi} closeDialog={closeDialog} id={id} passportStatus={passport?.status} onSuccess={fetchPassport}/>
            <header className="bg-surface border-b border-line-soft px-8 pt-5 flex flex-col gap-2">
                <nav aria-label="fil d'ariane" className="text-sm text-ink-muted">
                    <ol className="flex items-center gap-1">
                        <li className="text-brand-700 hover:text-brand-900 font-semibold transition-colors"><Link to={"/passports"}>Passeport</Link></li>
                        <li>/</li>
                        <li aria-current="page">{passport?.identification?.upi}</li>
                    </ol>
                </nav>
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 ">
                    <div className="flex-col gap-2 sm:flex-1 min-w-0 flex">
                        <div className="flex items-center gap-2  ">
                            <h1 className="font-mono sm:text-xl text-lg break-words">{passport?.identification?.upi}</h1>
                            <span className={`${STATUS_STYLES[passport?.status]} inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap`}>{STATUS_LABELS[passport?.status]}</span>
                            <span className="bg-slate-100 text-slate-600 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ">{`Version ${passport?.version}`}</span>
                        </div>
                        <p className="text-ink-muted text-sm truncate">{`${passport?.productId?.name} - ${passport?.identification?.responsibleOperator}`}</p>
                    </div>

                    <div className="sm:gap-2.5 grid grid-cols-2 sm:flex sm:flex-wrap w-full sm:w-auto gap-2 ">
                        <button type="button" className={`${btnBase} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas`}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                strokeLinecap="round" strokeLinejoin="round"
                                aria-hidden="true" className="size-4.5 shrink-0 mt-px text-brand-700">
                                <rect x="4" y="4" width="7" height="7" />
                                <rect x="13" y="4" width="7" height="7" />
                                <rect x="4" y="13" width="7" height="7" />
                                <path d="M13 13h3v3h-3z" />
                                <path d="M19 19h1" />
                            </svg>
                            Code QR
                        </button>
                        { can(user.role, 'passport:changeStatus') && <button className={`${btnBase} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas`} onClick={openDialog}>Changer de statut</button>}
                    {can(user.role, 'passport:changeStatus') &&  <Link to={`/modifier/${passport?.id}`} className={`${btnBase} px-4 bg-brand-700 text-surface font-semibold hover:bg-brand-900 col-span-2 order-first sm:order-last `}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4 shrink-0">
                            <path d="M4 20h4l10-10-4-4L4 16z" />
                            <path d="M14 6l4 4" />
                        </svg>
                        Modifier
                        </Link> }
                        {can(user.role, 'event:create') &&  <button className={`${btnBase} px-3.5 border border-line text-surface font-semibold bg-brand-700 hover:bg-brand-900`} onClick={openEventDialog}>Ajouter un évenement</button>}
                        {can(user.role, 'screen:print') && <button className=" whitespace-nowrap inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-brand-700 text-surface text-sm font-semibold hover:bg-brand-900 transition-colors" onClick={()=> window.print()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4 shrink-0">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                            <path d="M7 10l5 5 5-5" />
                            <path d="M12 15V3" />
                        </svg>
                        Exporter
                    </button>}
                    </div>
                </div>

                <div className="flex overflow-x-auto gap-6">
                    {PASSPORT_SECTIONS.filter(s=>passport[s.id]).map(s=>{
                        return <a key={s.id} href={`#${s.id}`} className={s.id === activeId ? tabActive : tabInactive}>{s.label}</a>
                    })}
                </div>
            </header>

            <main className="px-4 sm:px-8 py-6 sm:py-7 flex flex-col gap-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="border border-line-soft rounded-xl bg-surface p-5">
                        <p className="text-ink-muted text-xs font-medium ">Capacité nominale</p>
                        <p className="text-ink text-2xl font-semibold ">{`${passport?.performance?.nominalCapacity?.value ?? "-"} ${passport?.performance?.nominalCapacity?.unit}`}</p>
                    </div>
                    <div className="border border-line-soft rounded-lg bg-surface p-5">
                        <p className="text-ink-muted text-xs font-medium ">État de santé</p>
                        <p className={`${SOH_LEVELS[lastSoh >= 80 ? 0 : (lastSoh >= 65 ? 1 : 2)].style} text-2xl font-semibold`}>{lastSoh ? `${lastSoh}%` : `-`}</p>
                    </div>
                    <div className="border border-line-soft rounded-lg bg-surface p-5">
                        <p className="text-ink-muted text-xs font-medium ">Contenu recyclé</p>
                        <p className="text-ink text-2xl font-semibold ">{`${passport?.environment?.materialFootprint?.recycledContent ?? "-"}%`}</p>
                    </div>
                    <div className="border border-line-soft rounded-lg bg-surface p-5">
                        <p className="text-ink-muted text-xs font-medium ">Interventions</p>
                        <p className="text-ink text-2xl font-semibold ">{passport?.lifecycleEvents?.length}</p>
                    </div>
                   
                </div>

                <section className="bg-surface border border-line-soft rounded-xl p-5 sm:p-6 flex flex-col gap-5">
                    <h2 className="text-based font-semibold">{PASSPORT_SECTIONS.find(s => s.id === activeId)?.label}</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 gap-x-8">
                            {PASSPORT_VIEW.find(s => s.id === activeId)?.fields
                            .map(f => (
                                <Field
                                    style={f.span ? `col-span-2 lg:col-span-${f.span}` : ""}
                                    label={f.label}
                                    value={renderValue(getByPath(passport?.[activeId], f.key), f)}
                                />
                            ))}
                    </div>

                </section>

                <section className="flex flex-col gap-4">
                        <header className="flex flex-wrap items-baseline justify-between gap-3">
                            <h2 id="interventions" className="text-base font-semibold">
                                Journal des interventions
                            </h2>
                            <p className="text-ink-muted text-[13px]">
                                En ajout seul - aucune déclaration ne peut être modifiée après coup
                            </p>
                        </header>

                        {
                            (passport?.lifecycleEvents ?? []).length === 0 && (
                                <article className="border border-line-soft bg-surface rounded-xl p-5 sm:px-6 text-ink-muted text-center">
                                    Aucune intervention enregistée pour cette batterie !
                                </article>
                            )
                        }

                        {
                            passport?.lifecycleEvents?.map(event =>{
                                return(
                                    <article className="border border-line-soft bg-surface rounded-xl p-5 sm:px-6 grid grid-cols-1 sm:grid-cols-[148px_minmax(0,1fr)] gap-5">
                                        <div className="flex flex-row sm:flex-col gap-2 sm:gap-1">
                                            <p className="font-semibold tabular-nums">{formatDate(event?.date)}</p>
                                            <p className="text-sm text-ink-muted">{formatRelative(event?.date)}</p>
                                        </div>

                                        <div className="flex flex-col gap-2.5 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2.5">
                                                <span className={`${EVENT_STYLES[event.type].className} rounded-full text-sm px-3`}>{EVENT_STYLES[event.type].label}</span>
                                                <p className="text-[13px] text-ink-muted">{event.actorRole}</p>
                                            </div>
                                            <p className="text-sm leading-relaxed">{event.description}</p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4">
                                           {
                                            event?.stateOfHealth != null && (
                                                <span className={`px-3 text-sm rounded-full bg-canvas ${SOH_LEVELS[lastSoh >= 80 ? 0 : (lastSoh >= 65 ? 1 : 2)].style}`}>{`État de santé ${event.stateOfHealth}%`}</span>
                                             )

                                           }

                                           {
                                            event?.documentUrl != null && (
                                                <span><a
                                                href={event?.documentUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-brand-700 text-sm flex flex-row gap-1 items-center px-3 whitespace-nowrap"
                                                >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                                                    strokeLinecap="round" strokeLinejoin="round"
                                                    aria-hidden="true" className="size-4 shrink-0">
                                                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                                                    <path d="M14 3v5h5" />
                                                </svg>
                                                <p>Rapport de mesure</p>
                                                </a></span>
                                             )
                                           }
                                        </div>
                                    </article>
                                )
                            })
                        }
                </section>
            </main>
        </div>
    )
}

export default PassportDetail

