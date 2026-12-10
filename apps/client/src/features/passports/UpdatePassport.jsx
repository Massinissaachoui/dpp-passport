import { Link, useParams, useNavigate } from "react-router-dom"
import {PASSPORT_VIEW } from "../../config/passport_section.js"
import { renderInput } from "./renderInput.jsx"
import { useEffect, useState } from "react"
import getByPath from "../../utils/getByPath.js"
import { setByPath } from "../../utils/setByPath.js"
import { createPassport, getPassport, updatePassport } from "../../api/passports.js"
import { listProducts } from "../../api/product.js"
import CompletenessBar from "../../components/form/CompletenessBar.jsx"
import ErrorSummary from "../../components/feedback/ErrorSummary.jsx"
import { STATUS_LABELS, STATUS_STYLES } from "../../config/status.js"
import ErrorState from "../../components/feedback/ErrorState.jsx"
import { ERROR_STATES } from "../../config/errorState.js"
import { LockIcon, SearchIcon, WarningIcon } from "../../components/icons/index.jsx"
import PassportSkeleton from "../../components/feedback/PassportSkeleton.jsx"




const base = "inline-flex items-center justify-center h-10 rounded-lg text-sm transition-colors whitespace-nowrap"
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

const BTN_DANGER =
    `${BASE} bg-red-600 text-white hover:bg-red-500 ` +
    'focus-visible:outline-red-600 disabled:hover:bg-red-600'


function UpdatePassport(){
    const {id} = useParams()

    const [form, setForm] = useState({});
    const [sectionId, setSectionId] = useState(0);
    const [completed, setCompleted] = useState([]); 
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(false);
    const [errors, setErrors] = useState([])
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loadErrorStatus, setLoadErrorStatus] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    

    function onChange(value, path){
        setForm(setByPath(form,path,value));
        console.log(`[DEBUG FORM] ${JSON.stringify(form, null, 2)}`);
    }

    function checkCompleted(){
        PASSPORT_VIEW.map(section =>{
            let existing = true
            section.fields.map(field =>{
                if(field.required){
                    if(getByPath(form, `${section.id}.${field.key}`) === undefined || getByPath(form, `${section.id}.${field.key}`) ==="" ) existing = false
                    
                }
            })
            if(existing === true) {setCompleted(prev => [... new Set([...prev, section.id])])}
            else if(completed.includes(section.id)) {setCompleted(prev => prev.filter(item => item !== section.id))}
           
        })
    }

    function handleToggle(e){
        setSectionId(e.target.nextElementSibling.id);
    }

    

    function handleUpdate(){
        setIsSubmitting(true);
        const {version, productId, status, identification, ...rest} = form
        const {upi, ...restIdentification}= identification
        const payload = {identification:{...restIdentification},...rest}
        updatePassport(payload, id)
                        .then(data=> navigate(`/passports/${data.id}`))
                        .catch(err=> {setError(true);
                            if(err.response?.status ===400)setErrors(err.response?.data.message.split(". "))
                            else(setErrors(err.response?.data.message))
                        })
                        .finally(()=>{setIsSubmitting(null)})
                        
        
    }

    function fetchPassport(){
        setLoadErrorStatus(false);
        setIsLoading(true)
        getPassport(id)
                    .then(data =>{
                        const { id, lifecycleEvents,createdAt,updatedAt, ...rest }= data;
                        setForm(rest)
                    }) 
                    .catch((err)=>setLoadErrorStatus(err.response?.status))
                    .finally(()=>setIsLoading(false))
    }

    useEffect(()=>{
        fetchPassport()
        
    },[])


    useEffect(()=>{
        checkCompleted()
    },[form])


    useEffect(()=>{
        async function getProduct(){
            try{
                const products = await listProducts();
                setProducts(products) /// a revoir 
            }catch(err){
                console.log(err.response.message)
            }
        }
        getProduct();
    },[])


    const total = PASSPORT_VIEW.length
    const progress = completed.length

    if (isLoading){
        return(
            <PassportSkeleton/>
        )
    }

    if(loadErrorStatus){ // laaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
        switch(loadErrorStatus){
            case 404:
                return(
                    <ErrorState 
                        
                        title={ERROR_STATES[loadErrorStatus].title} 
                        description={ERROR_STATES[loadErrorStatus].message}
                        icon ={SearchIcon}
                    >
                        <Link to="/passports" className={BTN_PRIMARY}>Voir les passeports</Link>
                    </ErrorState>
                )
            case 403:
                return(
                     <ErrorState 
                        
                        title={ERROR_STATES[loadErrorStatus].title} 
                        description={ERROR_STATES[loadErrorStatus].message}
                        icon ={LockIcon}
                    >
                        <div className="flex gap-2">
                            <Link to="/passports" className={BTN_SECONDARY}>Annuler</Link>
                            <Link to="/habilitation" className={BTN_PRIMARY}>Demamder une habilitation</Link>
                        </div>
                    </ErrorState>
                )
            default:
                return(
                     <ErrorState 
                        
                        title={ERROR_STATES["default"].title} 
                        description={ERROR_STATES["default"].message}
                        icon ={WarningIcon}
                    >
                        <div className="flex gap-2">
                            <Link to="/passports" className={BTN_SECONDARY}>Annuler</Link>
                            <button className={BTN_PRIMARY} onClick={()=>fetchPassport()}>Réessayer</button>
                        </div>
                    </ErrorState>
                )
        }
    }


    return(
        <form  className="flex flex-col">
            <header className="bg-surface border-b border-line-soft px-4 sm:px-8 py-4 flex-col items-center ">
                
                    <nav aria-label="fil d'ariane" className="text-sm text-ink-muted">
                        <ol className="flex items-center gap-1">
                            <li className="text-brand-700 hover:text-brand-900 font-semibold transition-colors"><Link to={"/passports"}>Passeports</Link></li>
                            <li>/</li>
                            <li className="text-brand-700 hover:text-brand-900 transition-colors"><Link to={`/passports/${id}`}>{form?.identification?.upi}</Link></li>
                            <li>/</li>
                            <li aria-current="page">modifier</li>
                        </ol>
                    </nav>

                    <div className="flex justify-center sm:justify-between py-4 flex-wrap items-center gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-2">
                            <h1 className="text-xl sm:text-lg font-semibold text-ink">Modifier le passeport</h1>
                            <span className={`${STATUS_STYLES[form?.status]} inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap`}>{STATUS_LABELS[form?.status]}</span>
                            <span className="bg-slate-100 text-slate-600 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ">{`Version ${form?.version}`}</span>
                        </div>
                        {form?.status === "Active" ?
                        <div className="sm:flex grid grid-cols-1 w-full sm:w-auto gap-3">
                            <Link to={"/passports"} className={`${base} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas `}>Annuler</Link>
                            <button type="button" onClick={handleUpdate} className={`${base} col-span-2 px-10 bg-brand-700 text-surface font-semibold hover:bg-brand-900 order-first sm:order-last disabled:bg-line-soft disabled:text-ink-muted disabled:cursor-not-allowed disabled:hover:bg-line-soft`} disabled={isSubmitting} >
                                {isSubmitting && <div className=" mx-1 h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />}
                                {isSubmitting ? "Enregistrement" : "Enregistrer les modification"}
                            </button> 
                        </div>
                        : 
                        <div className="sm:flex grid grid-cols-1 w-full sm:w-auto gap-3">
                            <Link to={"/passports"} className={`${base} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas order-last`}>Annuler</Link>
                            <button type="button" onClick={handleUpdate} className={`${base} px-10 bg-surface text-ink font-medium  border border-line-soft hover:bg-brand-900 sm:order-last disabled:bg-line-soft disabled:text-ink-muted disabled:cursor-not-allowed disabled:hover:bg-line-soft`} disabled={isSubmitting} >
                                {isSubmitting  && <div className=" mx-1 h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />}
                                {isSubmitting ? "Modification" : "Modifier le brouillion"}
                            </button>
                        
                        </div>
                        }
                        
                    </div>
            </header>

            <section className="flex flex-col gap-5 px-3 sm:px-8 py-6">

                {error && <ErrorSummary errors={errors}/>}

                <div className="bg-surface rounded-xl border-1 border-brand-700 p-6">
                    <div className="flex justify-between ">
                        <h2 className="font-semibold">Produit</h2>
                        <span className={`px-2.5 py-0.5 text-xs rounded-xl font-semibold bg bg-[#EDF0F1] text-[#434E55]`}>Non modifiable</span>
                    </div>
                    <div className="flex flex-col gap-3 py-3">
                        <h2 className="text-sm font-semibold text-ink-muted">Modele de batterie</h2>
                        <p className="text-sm text-ink">{form?.productId?.name}</p>
                    </div>
                </div>

                <CompletenessBar progress={progress} total={total}/>

                {PASSPORT_VIEW.map((section, index) =>{
                    return(
                        <div key={index} className="bg-surface rounded-xl border border-line-soft p-6 flex flex-col gap-5">
                            
                                <button type="button" onClick={handleToggle} className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="font-semibold">{`${index+1}. ${section.label}`}</span>
                                    <span className={`px-2.5 py-0.5 text-xs rounded-xl font-semibold ${completed.includes(section.id) ? `bg-[#E7F3EC] text-[#0E5C43]`:`bg-[#FDF0E8] text-[#8A3520]`}`}>{completed.includes(section.id) ? "Renseignée" : "À completer"}</span>
                                </button>
                            

                                <div id={index} className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ${sectionId == index ? `grid-rows-[1fr]` : `grid-rows-[0fr] transition-none` }`}>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 overflow-hidden min-h-0">
                                            {section.fields.map(field=>{
                                                return(
                                                    <div key={field.key} className={`flex flex-col gap-1.5 min-w-0 min-h-0 overflow-hidden col-span-${field.span}`}>
                                                        <label htmlFor={field.key} className="text-sm font-semibold text-ink-muted">{field.label}
                                                            {field.required && <span className="text-red-700 ml-0.5" aria-hidden="true">*</span>}
                                                        </label>
                                                        {renderInput(getByPath(form, `${section.id}.${field.key}`),field,onChange, section.id, true)}
                                                    </div>
                                                )
                                            })}
                                </div>
                           </div>
                        </div>
                    )
                })}
            </section>
        </form>
    )
}

export default UpdatePassport