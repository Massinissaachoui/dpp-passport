import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { getPublicByUpi } from "../../api/passports";
import { SpinnerIcon } from "../icons/index.jsx";

function PassportSearch(){

    const [upi, setUpi] = useState("")
    const [error, setError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate();

    function handleSearch(e){
        
        e.preventDefault();
        console.log(upi)
        setIsSubmitting(true);
        getPublicByUpi(upi)
                        .then((data)=>navigate(`/passports/${data.id}`))
                        .catch((err)=> setError(err.response?.data?.message ?? "Impossible de joindre le serveur. Vérifiez votre connexion."))
                        .finally(()=>setIsSubmitting(false))
        

    }
    return(
        <section className="flex flex-col items-center py-10 gap-5">
            <form className="w-full max-w-2xl bg-surface border border-line-soft rounded-xl p-6 sm:p-7 flex flex-col gap-2" onSubmit={handleSearch}
            >
                <label htmlFor="upi"
                    className="text-[13px] font-semibold text-ink"
                > Identifiant unique de la batterie</label>
                {error &&  <p role="alert" className="text-sm text-red-700 pb-5 text-center">{error}</p>}
                <div className="flex flex-wrap gap-2.5">
                    
                    <input id="upi"
                        className="flex-1 min-w-0 basis-65 h-11.5 rounded-lg border border-line font-mono text-[15px] focus:border-brand-700 px-4"
                        placeholder="DPP-CA-VLT-2026-00012" onChange={(e)=>setUpi(e.target.value)}
                        required
                    />
                    <button type="submit"
                        className="shrink-0 h-11.5 px-5.5 rounded-lg bg-brand-700 text-surface font-semibold disabled:opacity-50 hover:bg-brand-900 animate-colors "
                        disabled={isSubmitting}
                    >{isSubmitting ? <span className="flex gap-2 items-center"><SpinnerIcon/>Recherche ...</span> : "Consulter"}</button>
                </div>
                <p className="text-xs text-ink-muted pt-3">L'identifiant est imprimé sur sur l'étiquette, à côté du code QR.</p>
            </form>
            <div className="border border-line-soft rounded-lg w-full max-w-2xl flex p-6 sm:p-7 gap-2 bg-surface items-center text-ink-muted text-[13px] gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true" className="size-4.5 shrink-0 mt-px text-brand-700">
                    <rect x="4" y="4" width="7" height="7" />
                    <rect x="13" y="4" width="7" height="7" />
                    <rect x="4" y="13" width="7" height="7" />
                    <path d="M13 13h3v3h-3z" />
                    <path d="M19 19h1" />
                </svg>
                <p>Vous pouvez aussi scanner le code QR directement.<br/>Les mêmes informations s'affichent </p>
            </div>
        </section>
    )
}

export default PassportSearch