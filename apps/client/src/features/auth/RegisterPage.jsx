import { useState } from "react";
import Logo from "../../components/Logo.jsx";
import { Link, useNavigate } from "react-router-dom"
import { register } from "../../api/auth.js";

function RegisterPage(){

    const [form, setForm] = useState({})
    const [validationError, setValidationError] = useState(false);
    const [cpwd, setCpwd] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submittingError, setSubmittingError] = useState(false);

    const navigate = useNavigate();

    function handleChange(value, name){
        setValidationError(false)
        setForm(prev => ({...prev, [name]: value}))
        console.log(`[DEBUG form] ${JSON.stringify(form, 2, null)}`)
    }
    
    function Compare(pwd, cpwd){
        return (pwd === cpwd)
    }

    function handleSubmit(e){
        e.preventDefault()
        if(!Compare(form?.password, cpwd)){
            setValidationError(true)
            return
        }
        //appel API
        setIsSubmitting(true)
        register(form)
                    .then(()=>navigate("/login"))
                    .catch((err)=>{setSubmittingError([err.status,err.response.data.message])})
                    .finally(setIsSubmitting(false))
    }
    return(
       <div className="min-h-screen flex flex-wrap bg-canvas">
            <header className="bg-transparent px-4 sm:hidden flex justify-center">
                <Link to={"/"} className="flex items-center font-semibold text-base gap-3 px-2 pt-7">
                    <Logo/>
                    <span>Passeport Batterie</span>
                </Link>
            </header>

            <aside className="flex-1 min-w-80 flex flex-col justify-between gap-12 p-14 bg-brand-800 text-brand-50 md:flex hidden sticky top-0 left-0 z-10 max-h-screen">
                <div className="flex items-center gap-3 font-semibold text-lg">
                    <Logo/>
                    <span>Passeport Batterie</span>
                </div>

                <div className="flex flex-col gap-5">
                    <h2 className="text-3xl lg:text-4xl font-semibold">Le passeport numérique des batteries de véhicules électriques</h2>
                    <p className="text-base leading-relaxed text-brand-200">Un identifiant unique par batterie, des informations accecibles à chaque acteur selon sa qualité, et un journal d'interventions que personne ne peut réecrire.</p>
                </div>

                <div className="flex flex-col gap-2.5 text-xs leading-relaxed text-brand-300">
                    <p>Règlement (UE) 2024/1781 sur l'écoconception des produits durables</p>
                    <p>Règlement (UE) 2023/1542 relatif aux batteries et aux déchets de batteries</p>
                </div>
                
            </aside>

            <main className="flex-1 min-w-80 px-6 py-10 sm:py-5 flex justify-center items-center">
                <div className="w-full max-w-sm flex flex-col gap-7">
                    {submittingError && submittingError[0] !== 409 && <p className="text-sm text-red-700 font-semibold text-center bg-red-700/10 rounded-xl py-3">{submittingError[1]}</p>}
                    <header className="flex flex-col gap-2">
                        <h1 className="font-semibold text-2xl tracking-tight">Créer un compte</h1>
                        <p className="text-ink-muted text-sm">Quelques informations suffisent pour se connecter</p>
                    </header>

                    <form className="flex flex-col gap-3 font-medium text-ink text-sm" onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="lName">Nom</label>
                            <input name="lastName" id="lName" type="text"  className="border bg-surface rounded-lg border-line h-11 px-3.5 text-base" required value={form?.lastName ?? ""} onChange={(e)=>handleChange(e.target.value, e.target.name)}/>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="fName">Prénom</label>
                            <input name="firstName" id="fName" type="text"  className="border bg-surface rounded-lg border-line h-11 px-3.5 text-base" required value={form?.firstName ?? ""} onChange={(e)=>handleChange(e.target.value, e.target.name)}/>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email">Adresse électronique</label>
                            <input name="email" id="email" type="email"  className={`border bg-surface rounded-lg border-line h-11 px-3.5 text-base ${submittingError[0] == 409 && "border-red-700 border-2" }`} required value={form?.email ?? ""} onChange={(e)=>handleChange(e.target.value, e.target.name)}/>
                            {submittingError[0] == 409 && <p className="text-xs text-red-700">{submittingError[1]}</p>}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password">Mot de passe</label>
                            <input name="password" id="password" type="password"  className={`border bg-surface rounded-lg border-line h-11 px-3.5 text-base ${validationError && "border-red-700 border-2"}`} value={form?.password ?? ""} onChange={(e)=>handleChange(e.target.value, e.target.name)}required/>
                            {validationError && <p className="text-xs text-red-700 ">Les deux mots de passe ne correspondent pas</p>}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="ConfirmPassword">Cofirmer le mot de passe</label>
                            <input name="confirmPassword" id="ConfirmPassword" type="password"  className={`border bg-surface rounded-lg border-line h-11 px-3.5 text-base ${validationError && "border-red-700 border-2"}`} onChange={(e)=>{setValidationError(false); setCpwd(e.target.value)}} required/>
                        </div>

                       <p className="rounded-lg bg-canvas px-4 py-3 text-xs leading-relaxed text-ink-muted">
                            Votre compte sera créé sans rôle. Vous pourrez consulter les passeports
                            publics et demander une habilitation ensuite.
                        </p>

                        <button type="submit" className="w-full h-12 rounded-lg text-base font-semibold bg-brand-700 text-surface hover:bg-brand-900 disabled:opacity-60 disabled:cursor-not-allowed" disabled={isSubmitting}>{isSubmitting ? "Création du compte ..." : "Créer le compte"}</button>
                    </form>

                    <div className="text-end">
                        <p className="text-ink-muted text-sm">Déja un compte ? <Link to={"/Login"} className="text-brand-700 font-semibold hover:text-brand-900">Se connecter</Link> </p>
                    </div>
                </div>
                
            </main>
        </div>
    )
}

export default RegisterPage