import { useState } from "react"
import { SpinnerIcon, CloseIcon } from "../../components/icons/index.jsx"
import { decide } from "../../api/requestRole.js"

const BASE =
    'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 ' +
    'text-sm font-medium transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'disabled:cursor-not-allowed disabled:opacity-50'

const BTN_SECONDARY =
    `${BASE} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 ` +
    'focus-visible:outline-slate-400 disabled:hover:bg-white'


function RejectRequestRoleDialog({ref, rolerequest, onSuccess}){

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setForm] = useState({status: "REJECTED"})
    const [submitError, setSubmitError] = useState(null)
    
    function onClose(){
        ref.current.close()
    }

    function handleChange(e){
         setForm(prev =>({
            ...prev,
            decisionReason: e.target.value
        }))
         console.log(JSON.stringify(form, 2, null))
       
    }

    function handleSubmit(e){
        e.preventDefault();
        setIsSubmitting(true);
        decide(rolerequest._id,form)
                                    .then(()=>{
                                        onSuccess();
                                        onClose();
                                    })
                                    .catch((err)=>{

                                        switch(err.status){
                                            case 409: 
                                                    onSuccess();
                                                    onClose(); 
                                                    break;
                                            case 403:
                                                    setSubmitError("Vous n'avez pas les droits pour cette action.") 
                                                    break;
                                            case 404:
                                                    onSuccess();
                                                    onClose();
                                                    break;
                                            case 400: 
                                                    setSubmitError("Motif vide ou invalide")
                                                    break;
                                            default:
                                                    setSubmitError("La décision n'a pas pu être enregistrée. Réessayez.")

                                        }
                                    })
                                    .finally(()=>{setIsSubmitting(false)})

    }



    return(
        
        <dialog ref={ref} className="m-auto border-xl bg-surface p-0 w-[min(480px,92vw)] backdrop:bg-ink/70 rounded-xl">
            
            <header className="px-8 pt-8 pb-4 border-b border-line-soft">
                {submitError && <p className="text-sm align-center text-red-700 pb-3">{submitError}</p>}
                <h2 className="font-semibold">Refuser la demande</h2>
                <p className="text-sm text-ink-muted">{`${rolerequest?.userId?.firstName} ${rolerequest?.userId?.lastName} - ${rolerequest?.requestedRole}`}</p>
                <button className="absolute right-4 top-4 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    onClick={onClose}
                >
                    <CloseIcon />
                </button>
            </header>
                
            <form className="px-8 py-6 flex flex-col gap-5" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="rejectReason" >Motif du refus <span className="text-red-700">*</span></label>
                    <textarea id="rejectReason" rows={3} className="border border-line-soft p-2" value={form.decisionReason ?? ""} required onChange={handleChange}/>
                </div>
                
                <div className="flex justify-end gap-3">
                    <button type="button" className={BTN_SECONDARY} onClick={onClose}>Annuler</button>
                    <button type="submit" className={`${BASE} text-red-700 bg-red-700/10 hover:bg-red-700/20`} disabled={isSubmitting}>
                        {isSubmitting && <SpinnerIcon />}
                        {isSubmitting ? 'Refus en cours…' : 'Refuser'}
                    </button>
                </div>
            </form>
        </dialog>     
                    
    )
}

export default RejectRequestRoleDialog