import {Link, useNavigate } from "react-router-dom"
import {PASSPORT_VIEW } from "../../config/passport_section.js"
import { renderInput } from "./renderInput.jsx"
import { useEffect, useState } from "react"
import getByPath from "../../utils/getByPath.js"
import { setByPath } from "../../utils/setByPath.js"
import { createPassport } from "../../api/passports.js"
import { listProducts } from "../../api/product.js"
import CompletenessBar from "../../components/form/CompletenessBar.jsx"
import ErrorSummary from "../../components/feedback/ErrorSummary.jsx"


const base = "inline-flex items-center justify-center h-10 rounded-lg text-sm transition-colors whitespace-nowrap"
function CreatePassport(){

    const [form, setForm] = useState({});
    const [sectionId, setSectionId] = useState(0);
    const [completed, setCompleted] = useState([]); //tableau index booleen //objet tableau index - 1
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState("");
    const [error, setError] = useState(false);
    const [errors, setErrors] = useState([])
    const [isSubmitting, setIsSubmitting] = useState(null);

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

    function handleFormSubmit(e){
        e.preventDefault();
        setIsSubmitting("publish");
        createPassport({productId:product._id, status:"Active", ...form})
                        .then(data=> navigate(`/passports/${data.id}`))
                        .catch(err=> {setError(true);
                            if(err.response?.status ===400)setErrors(err.response?.data.message.split(". "))
                            else(setErrors(err.response?.data.message))
                        })
                        .finally(setIsSubmitting(null))
                        
       
    }

    function handleDraftSaving(){
        setIsSubmitting("draft");
        createPassport({productId:product._id, status:"Draft", ...form})
                        .then(data=> navigate(`/passports/${data.id}`))
                        .catch(err=> {setError(true);
                            if(err.response?.status ===400)setErrors(err.response?.data.message.split(". "))
                            else(setErrors(err.response?.data.message)) //a revoir pas de liste
                        })
                        .finally(setIsSubmitting(null))
                        
        
    }

    useEffect(()=>{
        async function getProduct(){
            try{
                const products = await listProducts();
                setProducts(products)
            }catch(err){
                console.log(err.response.message)
            }
        }
        getProduct();
    },[])

     useEffect(()=>{
        checkCompleted()
    },[form])


    const total = PASSPORT_VIEW.length
    const progress = completed.length


    return(
        <form className="flex flex-col" onSubmit={handleFormSubmit}>
            <header className="bg-surface border-b border-line-soft px-4 sm:px-8 py-4 flex-col items-center ">
                
                    <nav aria-label="fil d'ariane" className="text-sm text-ink-muted">
                        <ol className="flex items-center gap-1">
                            <li className="text-brand-700 hover:text-brand-900 font-semibold transition-colors"><Link to={"/passports"}>Passeports</Link></li>
                            <li>/</li>
                            <li aria-current="page">nouveau</li>
                        </ol>
                    </nav>
                    
                    <div className="flex justify-between py-3 flex-wrap items-center gap-6">
                        <h1 className="text-xl sm:text-lg font-semibold text-ink">Nouveau passeport</h1>
                        <div className="sm:flex grid grid-cols-2 w-full sm:w-auto gap-3">
                            <Link to={"/passports"} className={`${base} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas`}>Annuler</Link>
                            <button type="button" onClick={handleDraftSaving} className={`${base} px-3.5 border border-line bg-surface font-medium text-ink hover:bg-canvas disabled:bg-line-soft disabled:text-ink-muted disabled:cursor-not-allowed disabled:hover:bg-line-soft disabled:bg-canvas disabled:text-ink-muted disabled:border-line-soft disabled:cursor-not-allowed`} disabled={completed.length !== total || isSubmitting} >
                                {isSubmitting === "draft" && <div className=" mx-1 h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />}
                                {isSubmitting ==="draft" ? "Enregistrement" : "Enregistrer le brouillon"}
                            </button>
                            <button type="submit" className={`${base} col-span-2 px-10 bg-brand-700 text-surface font-semibold hover:bg-brand-900 order-first sm:order-last disabled:bg-line-soft disabled:text-ink-muted disabled:cursor-not-allowed disabled:hover:bg-line-soft`}  disabled={completed.length !== total || !product || isSubmitting} >
                                {isSubmitting ==="publish" && <div className=" mx-1 h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden="true" />}
                                {isSubmitting === "publish" ? "Publication…" : "Publier"}
                            </button>
                        </div>
                    </div>
               
            </header>

            


            <section className="flex flex-col gap-5 px-3 sm:px-8 py-6">

                {error && <ErrorSummary errors={errors}/>}

                <div className="bg-surface rounded-xl border-1 border-brand-700 p-6">
                    <div className="flex justify-between ">
                        <h2 className="font-semibold">Produit</h2>
                        <span className={`px-2.5 py-0.5 text-xs rounded-xl font-semibold ${product ? `bg-[#E7F3EC] text-[#0E5C43]`:`bg-[#FDF0E8] text-[#8A3520]`}`}>{product ? "Produit choisi" : "Requis - à choisir"}</span>
                    </div>
                    <div className="flex flex-col gap-3 py-3">
                        <label className="text-sm font-semibold text-ink-muted">Modele de batterie<span className="text-red-700 ml-0.5">*</span></label>
                        <select className="h-10 px-3 w-full max-w-xl border border-line rounded-lg text-sm bg-surface"
                         onChange={(e)=>{setProduct(e.target.value); onChange(e.target.value, "productId")}}
                        >
                            <option value="">Selectionnez un produit ...</option>
                            {products.map(product=>{
                                return (<option key={product._id} value={product._id}>{product.name}</option>)
                            })}
                        </select>
                        <p className="text-xs text-ink-muted">Le produit ne peut plus être changé une fois le passeport créé.</p>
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
                                                        {renderInput(getByPath(form, `${section.id}.${field.key}`),field,onChange, section.id)}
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

export default CreatePassport