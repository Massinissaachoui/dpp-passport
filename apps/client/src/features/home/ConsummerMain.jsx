import { Link } from "react-router-dom"
import PassportSearch from "../../components/passports/PassportSearch"


function ConsummerMain(){
    return(
        <main className="px-4 sm:px-8 py-4">
            <div className="w-full max-w-4xl mx-auto flex flex-col gap-2">
                <PassportSearch/>
                <section className="w-full bg-surface rounded-lg max-w-2xl border border-line-soft p-6 sm:p-7 mx-auto flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <h2 className="font-semibold text-ink text-[17px]">Vous êtes un professionnel ?</h2>
                            <p className="leading-relaxed text-sm text-ink-muted">Votre compte donne accès aux informations publiques, identiques 
                                à celles du code QR. Les techniciens, recycleurs et auditeurs accèdent à des informations supplémentaires après 
                                vérification de leur qualité. 
                            </p>
                        </div>
                        <ul className="text-ink-muted text-xs mx-auto bg-canvas rounded-lg p-3">
                            <li><b className="text-ink">Technicien</b> — composition détaillée, consignes de démontage, journal des interventions</li>
                            <li><b className="text-ink">Recycleur</b> — en plus, les procédures de démontage et de traitement en fin de vie</li>
                            <li><b className="text-ink">Auditeur</b> — en plus, les éléments de conformité et la traçabilité</li>
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-4 items-center">
                            <Link to={"/habilitation/demande"} className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-brand-700 text-surface text-sm font-semibold hover:bg-brand-900 transition-colors">Demander une habilitation</Link>
                            <span className="text-xs text-ink-muted">Un justificatif professionnel vous sera demandé.</span>
                        </div>
                </section>
            </div>
        </main>
    )
}

export default ConsummerMain