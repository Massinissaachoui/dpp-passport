import { useNavigate } from "react-router-dom"
import { ROLES } from "../../config/roles"
import { SpinnerIcon } from "../../components/icons/index.jsx"
import { useEffect, useState } from "react"
import { requestRole } from "../../api/requestRole.js"
import ErrorState from "../../components/feedback/ErrorState.jsx"
import { REQUEST_ROLE_ERRORS } from "../../config/errorState.js"
import { Breadcrumb } from "../../components/layout/Breadcrumb.jsx"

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


function RequestRole(){
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [checked, setChecked] = useState("")
    const [form, setForm] = useState({})
    const [submitError, setSubmitError] = useState(null)

    const navigate = useNavigate();

    function handleChange(name, value){
        setForm(prev =>({
            ...prev,
            [name]: value
        }))
       
    }


    function handleSubmit(e){
        e.preventDefault();
        setIsSubmitting(true);

        console.log(`[DEBUG FORM ENVOYÉ] ${JSON.stringify(form,2,null)}`)
        requestRole(form)
                        .then(()=>navigate('/habilitation/suivi', { replace: true }))
                        .catch((err)=>{
                           setSubmitError(err.status)
                        })
                        .finally(()=>setIsSubmitting(false))
    }

    
    
    return (
        <div>
        <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Demande Habilitations' }]}/>
        <div className="mx-auto w-full max-w-2xl py-5 rounded-xl bg-surface px-10 mt-10 ">
            <header className="mb-6">
                <h1 className="text-xl font-semibold">Demander une habilitation</h1>
                <p className="mt-1 text-sm text-ink-muted">Votre compte n'a pas encore de rôle. Indiquez celui dont vous avez besoin et pour quelle organisation.</p>
            </header>

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <fieldset className="flex flex-col gap-5 py-5">
                    <legend className="text-ink font-semibold text-md sm:text-lg">Quel rôle demandez-vous ?</legend>
                    {ROLES.map(role => {
                        return(
                            <label key={role.key} className="flex items-center gap-5 rounded-lg border border-line-soft p-4 cursor-pointer has-[:checked]:border-accent has-[:checked]:bg-accent/5">
                                <input type="radio" role="role" onChange={(e)=>{setChecked(role.key); handleChange(e.target.name, e.target.value)}} checked={ checked === role.key} value={role.key} name="requestedRole"/>
                                <span className="flex flex-col">
                                    <span className="font-medium">{role.label}</span>
                                    <span className="text-xs text-ink-muted">{role.hint}</span>
                                </span>
                            </label>
                        )
                    })}
                </fieldset>


                <div className="flex flex-col">
                    <label className="font-medium">Document justificatif</label>
                    <input type="url" placeholder="https://..." className="border border-line-soft rounded-lg p-2 text-sm" name="documentUrl" value={form?.documentUrl ?? ""} onChange={(e)=>handleChange(e.target.name, e.target.value)}/>
                </div>

                <div className="flex flex-col">
                    <label className="font-medium">Justification</label>
                    <textarea type="text" placeholder="Expliquez pourquoi ce rôle vous est nécecssaire" className="border border-line-soft rounded-lg p-2 text-sm" name="justification" value={form?.justification ?? ""} onChange={(e)=>handleChange(e.target.name, e.target.value)}/>
                </div>
                {submitError && (
                    <p role="alert" className="text-sm text-red-700">{REQUEST_ROLE_ERRORS[submitError] ?? REQUEST_ROLE_ERRORS.default}</p>
                )}

                <div className="flex gap-3 justify-end">
                        <button type="button" className={BTN_SECONDARY} onClick={() => navigate(-1)}>
                            Annuler
                        </button>

                        <button type="submit" className={BTN_PRIMARY} disabled={isSubmitting}>
                            {isSubmitting && <SpinnerIcon />}
                            {isSubmitting ? 'Envoi…' : 'Envoyer la demande'}
                        </button>
                </div>
            </form>
        </div>
        </div>
        
  )
}

export default RequestRole