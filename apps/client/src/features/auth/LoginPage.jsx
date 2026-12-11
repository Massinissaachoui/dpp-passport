import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { useAuth } from "../../context/AuthContext.jsx";
import Logo from "../../components/Logo.jsx";


function LoginPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {login} = useAuth();
    const navigate = useNavigate();

    function handleInputChange(type, e){
        setError("");
        if(type === "email") setEmail(e.target.value);
        if(type  === "password") setPassword(e.target.value);
    }


    async function handleSubmit(e){
        e.preventDefault();
        try{
            setIsSubmitting(true);
            await login(email,password, rememberMe);
            setError("");
            navigate("/", {replace: true});
        }catch(err){
            setError(err.response?.data?.message ?? "Connexion impossible, réessayez");
        }finally{
            setIsSubmitting(false);
        }
    }


    return(
        <div className="min-h-screen flex flex-wrap bg-canvas">
            <header className="bg-transparent px-4 sm:hidden flex justify-center">
                <Link to={"/"} className="flex items-center font-semibold text-base gap-3 px-2 pt-7">
                    <Logo/>
                    <span>Passeport Batterie</span>
                </Link>
            </header>
            <aside className="flex-1 min-w-80 flex flex-col justify-between gap-12 p-14 bg-brand-800 text-brand-50 md:flex hidden">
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

            <main className="flex-1 min-w-80 px-6 py-10 sm:py-14 flex justify-center items-center">
                <div className="w-full max-w-sm flex flex-col gap-7">
                    <header className="flex flex-col gap-2">
                        <h1 className="font-semibold text-2xl tracking-tight">Se connecter</h1>
                        <p className="text-ink-muted text-sm">Accédez à votre compte selon votre rôle</p>
                    </header>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <form className="flex flex-col gap-5.5 font-medium text-ink text-sm" onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email">Adresse électronique</label>
                            <input name="email" id="email" type="email" value={email} className="border bg-surface rounded-lg border-line h-11 px-3.5 text-base" required autoComplete="email" onChange={(e) => handleInputChange("email", e)} />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="flex justify-between items-baseline">
                                <label htmlFor="password">Mot de passe</label>
                                <a className="text-brand-700 hover:text-brand-900 cursor-pointer">Mot de passe oublié ?</a>
                            </div>
                            <input name="password" id="password" type="password" value={password}  className="border bg-surface rounded-lg border-line h-11 px-3.5 text-base" required autoComplete="current-password" onChange={(e) => handleInputChange("password", e)}/>
                        </div>
                        <label className="flex gap-2.5 items-center text-sm text-ink-muted">
                            <input type="checkbox" className="size-4 accent-brand-700" checked={rememberMe} onChange={(e)=> setRememberMe(e.target.checked)}/>
                            Rester connecté sur cet appareil
                        </label>

                        <button type="submit" className="w-full h-12 rounded-lg text-base font-semibold bg-brand-700 text-surface hover:bg-brand-900 disabled:opacity-60 disabled:cursor-not-allowed" disabled={isSubmitting}>{!isSubmitting? "Se connecter" : "Connexion ..."}</button>

                    </form>

                    <p className="text-ink-muted text-sm">Pas encore de compte ? <Link to={"/register"} className="text-brand-700 font-semibold hover:text-brand-900">Créer un compte</Link></p>

                    <div className="flex gap-3 p-4 rounded-lg border bg-surface border-line-soft text-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4.5 shrink-0 mt-px text-brand-700">
                            <rect x="4" y="4" width="7" height="7" />
                            <rect x="13" y="4" width="7" height="7" />
                            <rect x="4" y="13" width="7" height="7" />
                            <path d="M13 13h3v3h-3z" />
                            <path d="M19 19h1" />
                        </svg>
                        <p className="text-ink-muted">Vous cherchez seulement les informations d'une batterie ? Scannez le code QR de son étiquette, aucun compte n'est nécessaire.</p>
                    </div>
                </div>
            </main>

        </div>
    )
}

export default LoginPage