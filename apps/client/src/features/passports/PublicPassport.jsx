import { useEffect, useState } from "react"
import PassportSkeleton from "../../components/feedback/PassportSkeleton"
import {useParams, useLocation, Link} from "react-router-dom";
import {PASSPORT_SECTIONS, SOH_LEVELS, PASSPORT_VIEW} from "../../config/passport_section.js"
import Field from "../../components/Field.jsx";
import getByPath from "../../utils/getByPath.js";
import { renderValue } from "./renderValue.jsx";
import { useRef } from "react";
import { getPublicByUpi } from "../../api/passports.js";
import Logo from "../../components/Logo.jsx";
import { STATUS_LABELS, STATUS_STYLES } from "../../config/status.js";


const btnBase = "inline-flex items-center sm:gap-2 h-10 rounded-lg text-sm transition-colors justify-center ";
const tabBase = "py-3 px-0.5 border-b-2 text-sm whitespace-nowrap transition-colors";
const tabActive   = `${tabBase} border-brand-700 text-brand-700 font-semibold`;
const tabInactive = `${tabBase} border-transparent text-ink-muted font-medium hover:text-ink`;


function PublicPassport(){

    const {upi} = useParams();
    const [passport, setPassport] = useState({});
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
  

    const {hash} = useLocation();
    const activeId = hash ? hash.slice(1) : PASSPORT_SECTIONS[0].id

    
    const sohEvents = (passport?.lifecycleEvents ?? []).filter(e => e.stateOfHealth != null);
    const lastSoh = sohEvents.length  ? [...sohEvents].sort((a,b)=> new Date(b.date) - new Date(a.date))[0].stateOfHealth : null;

    function fetchPassport(){
        getPublicByUpi(upi)   
                    .then(setPassport)
                    .catch((err)=>setError(err.response?.data?.message ?? "Impossible de joindre le serveur. Vérifiez votre connexion."))
                    .finally(()=>setIsLoading(false))
    }

    useEffect(()=>{
        setIsLoading(true)
        fetchPassport()
                    
    }, [])

    if(error) return <p className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800 mt-5 text-center">{error}</p>
    return(
        isLoading ? <PassportSkeleton/> : 

        <div className="bg-canvas">
            <header className="bg-surface border-b border-line-soft ">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
                    <Link to={"/"} className="flex items-center gap-2 text-lg font-semibold text-accent">
                        <Logo/>
                        <span>Passeport Batterie</span>
                    </Link>
                    <Link to={"/login"} className="text-sm font-semibold text-accent hover:underline" >
                        Vous etes un professionnel ?  Se connecter
                    </Link>
                </div>

                <div className="mx-auto max-w-6xl px-6 pb-7 pt-6 flex flex-xol gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-ink">{passport?.productId?.name}</h1>
                        <p className="mt-1 text-sm text-ink-muted">{passport?.identification?.responsibleOperator}</p>
                        <p className="mt-3 inline-block rounded-md bg-canvas px-3 py-1.5 font-mono text-xs text-ink">{passport?.identification.upi}</p>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                        <span className={` ${STATUS_STYLES[passport?.status]} inline-flex rounded-full px-3 py-1 text-sm font-semibold`}>{STATUS_LABELS[passport?.status]}</span>
                        <p className="text-xs text-ink-muted">{"Règlement (UE) 2023/1542"}</p>
                    </div>

                </div>
            </header>

            <main className="px-4 py-6 sm:py-7 flex flex-col gap-6 mx-auto w-full max-w-7xl sm:px-6">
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

                <div className="flex overflow-x-auto gap-6 border-b-2 border-line-soft">
                    {PASSPORT_SECTIONS.filter(s=>passport[s.id]).map(s=>{
                        return <a key={s.id} href={`#${s.id}`} className={s.id === activeId ? tabActive : tabInactive}>{s.label}</a>
                    })}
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
            </main>

            <footer className="mt-10 border-t border-line-soft">
                <div className="mx-auto w-full max-w-7xl px-6 py-8 flex flex-col gap-4">
                    <div className="space-y-1">
                        <p className="text-xs text-ink-muted"> Données publiées par l'opérateur responsable au titre du règlement (UE) 2023/1542
                                                                relatif aux batteries et aux déchets de batteries.</p>
                        <p className="text-xs text-ink-muted">Ce passeport reste accessible pendant toute la durée de vie attendue du produit.</p>
                    </div>

                </div>
            </footer>
        </div>
        
    )
}

export default PublicPassport