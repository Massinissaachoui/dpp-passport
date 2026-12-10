import { useState } from "react"
import { CloseIcon, SpinnerIcon } from "../../components/icons/index.jsx"
import { useAuth } from "../../context/AuthContext.jsx"
import { ALLOWED_ROLES_BY_TYPE } from "../../config/allowedRolesByType.js"
import { addEvent } from "../../api/passports.js"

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



function AddEventDialog({ref, closeDialog, title, upi, id, onSuccess}){

    const [form, setForm] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const {user} = useAuth()
    function handleSubmit(e){
        e.preventDefault();
        setIsLoading(true);
        addEvent(id, form)
                        .then((data)=>{
                            onSuccess();
                            closeDialog();
                        })
                        .catch((err)=>setError(err?.response?.data?.message ?? "Impossible de joindre le serveur. Vérifiez votre connexion."))
                        .finally(()=> setIsLoading(false))
    }

    function handleChange(name, value){
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
        console.log(JSON.stringify(form, 2, null))
    }


    return(
        <dialog ref={ref} className="m-auto rounded-xl p-0 w-[min(520px, 92vw)] backdrop:bg-ink/70">
            <header className="px-8 pt-10 pb-3 border-b border-line-soft">
                {error && (
                        <p role="alert" className="text-sm text-red-700 pb-5 text-center">{error}</p>
                    )}
                <h2 className="font-semibold">{title}</h2>
                <p className="text-xs text-ink-muted">{upi}</p>
                <button className="absolute right-2 top-2 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    onClick={closeDialog}
                >
                    <CloseIcon />
                </button>
            </header>

            <form className="px-8 py-6 flex flex-col gap-7" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                    <label className="font-medium">Type d'intervention <span className="text-red-700">*</span></label>
                    <select className="border border-line-soft h-10 rounded-xl text-sm px-3" name="type" value={form.type} onChange={(e)=>handleChange(e.target.name, e.target.value)} required>
                        <option className="text-sm" value=""  >Choisir un type d'évenement</option>
                        {["MAINTENANCE", "REPARATION", "MESURE_SOH", "RECYCLAGE", "SECONDE_VIE"].filter(f => ALLOWED_ROLES_BY_TYPE[f].includes(user.role)).map(type=>{
                            return(
                                <option key={type} className="text-sm" value={type}>{type}</option>
                            )
                        })}
                    </select>
                    <p className="text-xs text-ink-muted">Les types proposés dépendent de votre rôle</p>
                </div>

                {form.type === "MESURE_SOH" &&  
                    <div>
                        <label className="font-medium">Valeur SOH<span className="text-red-700">*</span></label>
                        <input type="number" className="border border-line-soft h-10 rounded-xl text-sm px-3" name="stateOfHealth" value={form.stateOfHealth ?? ""} required max={"100"} onChange={(e)=>handleChange(e.target.name, e.target.value)}/>
                    </div>
                }
                
                <div className="flex flex-col gap-1.5">
                    <label className="font-medium">Date d'intervention<span className="text-red-700">*</span></label>
                    <input type="date" className="border border-line-soft h-10 rounded-xl text-sm px-3" name="date" value={form.date ?? ""} required max={new Date().toISOString().split("T")[0]} onChange={(e)=>handleChange(e.target.name, e.target.value)}/>
                </div>
                
                <div className="flex flex-col gap-1.5">
                    <label className="font-medium">Déscription<span className="text-red-700">*</span></label>
                    <textarea rows={3} className="border border-line-soft rounded-xl p-2" name="description" value={form.description ?? ""} onChange={(e)=>handleChange(e.target.name, e.target.value)}/>
                </div>
                
                <p className="text-xs text-ink-muted">Consignée à votre nom. Une intervention enregistrée ne peut plus être modifiée.</p>

                <div className="flex flex-col justify-end gap-3 py-5 px-10 sm:flex-row">
                    <button type="button" className={BTN_SECONDARY} onClick={closeDialog} disabled={isLoading}>Annuler</button>
                    <button type="submit"  className={`${BTN_PRIMARY} px-12 order-first sm:order-last`} disabled={isLoading}>{isLoading ? <span className="flex items-center gap-2"><SpinnerIcon/> Enregistrement...</span> : "Enregistrer"}</button>
                </div>

            </form>

        </dialog>
    )
}

export default AddEventDialog