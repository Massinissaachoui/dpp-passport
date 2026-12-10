import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { STATUS_LABELS} from "../../config/status.js";
import { listPassports } from "../../api/passports.js";
import PassportsTable from "../../components/passports/PassportsTable.jsx";
import AsyncState from "../../components/passports/AsyncState.jsx";
import Pagination from "../../components/passports/Pagination.jsx";
import { listProducts} from "../../api/product.js";
import { getPublicByUpi } from "../../api/passports.js";




function MainPage(){

  
    const [error, setError] = useState("");
    const [isLoading, setIsLoading]= useState(true);
    const [status, setStatus] = useState("");
    const [upi, setUpi] = useState("")
    const [Allpassports, setAllPassports] = useState([]);
    const [product, setProduct] = useState();
    const [limit, setLimit] = useState("10");
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [productOptions, setProductOptions] = useState([]);

    const navigate = useNavigate()
    

    useEffect(()=>{
        setIsLoading(true);
        
        listPassports({limit, page, status: (status || {}), product: (product || {})})
                    .then((data)=>{
                        setAllPassports(data.passports);
                        setTotal(data.total);
                    })
                    .catch((err)=>setError(err.response?.data?.message ?? "Impossible de joindre le serveur. Vérifiez votre connexion."))
                    .finally(()=>setIsLoading(false))
    },[limit, page, status, product]);

    useEffect(()=>{
        listProducts()
                    .then(setProductOptions)
                    .catch((err)=>console.log(err))
                    
    },[])

    function handleSearchSubmit(e){
        e.preventDefault();
        getPublicByUpi(upi)
                        .then((data)=>navigate(`/passports/${data.id}`))
                        .catch((err)=>navigate(`/passports/${upi}`))
                             
    }


    
    const totalPage = Math.ceil(total/Number(limit));
  
   

    return (
        <div className="flex flex-col">



            <header className="px-10 py-7 bg-surface border-b border-line-soft flex-wrap flex items-center justify-center sm:justify-between gap-4">
                <h1 className="text-2xl font-semibold tracking-tight">Passeports</h1>
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                    <form onSubmit={handleSearchSubmit}>
                    <label className="flex items-center gap-2 h-10 px-3 bg-canvas border border-line-soft rounded-lg focus-within:border-brand-700">
                            <span className="sr-only">Rechercher un upi</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                strokeLinecap="round" strokeLinejoin="round"
                                aria-hidden="true" className="size-4 shrink-0 text-ink-muted">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M20 20l-4-4" />
                            </svg>
                                <input type="search" placeholder="Rechercher par upi..." className="w-full sm:w-50 bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none" 
                                onChange={(e)=>setUpi(e.target.value)}
                            />
                    </label>
                    </form>

                    <Link to={"/passeports/nouveau"} className=" whitespace-nowrap inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-brand-700 text-surface text-sm font-semibold hover:bg-brand-900 transition-colors w-full">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4 shrink-0">
                            <path d="M12 5v14" />
                            <path d="M5 12h14" />
                        </svg>
                        Nouveau passeport
                    </Link>
                </div>
            </header>




            <div className="flex flex-wrap justify-between gap-4 px-4 pt-6">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                        <label className="text-xs font-medium text-ink-muted">Status</label>
                        <select value={status} 
                            onChange={(e)=> {
                                setStatus(e.target.value);
                                setPage(1)
                            }}
                         className="h-10 px-2.5 min-w-44 bg-surface border border-line rounded-lg text-sm text-ink">
                            <option value="">Tous les status</option>
                            {
                                Object.keys(STATUS_LABELS).map(status => {
                                    return(
                                        <option value={status}>{STATUS_LABELS[status]}</option>
                                    )
                                })
                            }
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                        <label className="text-xs font-medium text-ink-muted">Produit</label>
                        <select className="h-10 px-2.5 min-w-0 w-full max-w-xs bg-surface border border-line rounded-lg text-sm text-ink"
                        value={product}
                        onChange={(e)=> {
                            setProduct(e.target.value);
                            setPage(1)
                        }}
                        >
                            <option value="">Tous les produits</option>
                           {
                            [...new Set(productOptions)].map(p => {
                                return (
                                    <option value={p.name}>{p.name}</option>
                                )
                            })
                           }
                        </select>
                    </div>
                     
                </div>
            </div>





            <div className="p-10 flex flex-col gap-6 overflow-x-auto">
                <AsyncState
                    isLoading={isLoading}
                    error={error}
                    isEmpty={Allpassports.length === 0}
                     emptyMessage="Aucun passeport pour le moment."
                >
                    <PassportsTable rows={Allpassports} />
                </AsyncState>
            </div>



            <Pagination
                limit={limit}
                page={page}
                totalPage={totalPage}
                onPageChange={setPage}
                onLimitChange = {(limit)=>{
                    setLimit(limit);
                    setPage(1);
                }}
            />



        </div>
    )
}

export default MainPage;