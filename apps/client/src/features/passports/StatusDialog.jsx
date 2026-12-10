import { useState } from "react"
import { CloseIcon, SpinnerIcon } from "../../components/icons/index.jsx"
import { ALLOWED_TRANSITIONS, PASSPORT_STATUSES, STATUS_ERRORS } from "../../config/allowdTransition.js"
import { STATUS_STYLES } from "../../config/status.js"
import { changeStatus } from "../../api/passports.js"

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




function StatusDialog({ref, upi, closeDialog, onSuccess, id, passportStatus}){

    const [checked, setChecked] = useState("")
    const [submitError, setSubmitError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    function handleSubmit(e){
        e.preventDefault();
        setIsSubmitting(true);
        changeStatus({status:checked},id)
                            .then(()=>{
                                closeDialog();
                                onSuccess();

                            })
                            .catch((err)=>{
                                const status = err.response?.status
                                setSubmitError(STATUS_ERRORS[status] ?? STATUS_ERRORS.default)
                            })
                            .finally(
                                setIsSubmitting(false)
                            )
    }

    return(
        <dialog className={`rounded-xl p-0 w-[min(600px,92vh)] backdrop:bg-ink/70 scrollbar-none m-auto ${isSubmitting && "bg-transparent"}`} ref={ref}>
            {isSubmitting ? 
            <div className="flex justify-center">
                <SpinnerIcon />
            </div> :
            <div>
            <header className="px-9 pt-8 pb-4 border-b border-line-soft">
                    {submitError && (
                        <p role="alert" className="text-sm text-red-700 pb-5 text-center">{submitError}</p>
                    )}
                    <h2 className="text-xl font-semibold">Changer le status</h2>
                    <p className="text-sm text-ink-muted">{upi}</p>
                <button className="absolute right-4 top-4 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    onClick={closeDialog}
                >
                    <CloseIcon />
                </button>
            </header>

            <form id="statusForm" className="px-9 py-6 flex flex-col gap-5 border-b border-line-soft" onSubmit={handleSubmit}>
                <fieldset className="border-0 p-0 flex flex-col gap-3 ">
                    <legend className="text-sm font-medium mb-2">Vers quel status ?</legend>
                    {PASSPORT_STATUSES.map(status=> {
                        return(
                        <label id={status.key} key={status.key} className={`flex items-center gap-4 rounded-lg border border-line-soft p-4 cursor-pointer has-[:checked]:border-accent has-[:checked]:bg-accent/5 has-[:disabled]:opacity-50 has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-canvas`}>
                            <input type="radio" value={status.key} onChange={()=>setChecked(status.key)} checked={checked === status.key} disabled={!ALLOWED_TRANSITIONS[passportStatus].includes(status.key)}/>
                            <div>
                                <span className={`font-medium text-sm ${STATUS_STYLES[status.key]} rounded-xl px-3 py-1 w-auto`}>{status.label}</span>
                                <p className="text-xs text-ink-muted">{status.hint}</p>
                                {!ALLOWED_TRANSITIONS[passportStatus].includes(status.key) && <p className="text-xs text-amber-700">{`La tranistion vers ${status.label} n'est pas autorisée`}</p>}
                            </div>
                        </label>
                    )
                    })}

                </fieldset>

                <div className="">
                    <label htmlFor="motif" className="text-sm">
                        <h2 className="font-medium">Motif <span className="text-red-700">*</span></h2>
                    </label>
                    <textarea className="text-sm w-full rounded-lg border border-line-soft p-2 resize-none" required placeholder="Expliquez la raison du changement..."/>
                </div>
                
            </form>

            <footer className="flex justify-end gap-3 py-5 px-10">
                <button type="button" className={BTN_SECONDARY} onClick={closeDialog}>Annuler</button>
                <button type="submit" form="statusForm" className={`${BTN_PRIMARY} px-12`}>publier</button>
                

            </footer>
            </div>
            }

        </dialog>
    )
}

export default StatusDialog