import { Outlet, Link, NavLink } from "react-router-dom";
import Logo from "../Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { ROLE_LABELS } from "../../config/roles.js";
import { ICONS } from "../icons.jsx";
import { navFor } from "../../config/navigation.js";


function AppLayout(){

    const navBase = "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm";
    const {user, logout} = useAuth();
    const nav = navFor(user?.role);
    const cols = nav.items.length +1
    

    return(
        <div className="min-h-screen bg-canvas flex">
            <nav className="w-66 border-r border-line-soft shrink-0 bg-surface px-4 py-6 md:flex flex-col gap-7 hidden sticky top-0 h-screen">
                <Link to={"/"} className="flex items-center font-semibold text-base gap-3 px-2">
                    <Logo/>
                    <span>Passeport Batterie</span>
                </Link>
                <div className="flex flex-col gap-1">
                    <p className="text-[11px] font-semibold uppercase text-ink-muted tracking-wider mb-1.5 px-3">{ROLE_LABELS[user?.role]}</p>
                    {nav.items.map(item =>{
                        return(
                            <NavLink
                                to={item.to} end
                                key={item.to}
                                className={({ isActive }) =>
                                    isActive
                                        ? `${navBase} bg-brand-100 text-brand-700 font-semibold`
                                        : `${navBase} text-ink-muted font-medium hover:bg-canvas hover:text-brand-900`
                                }
                            >
                                {ICONS[item.icon]}
                                {item.label}
                            </NavLink>
                        )
                    })}
                </div>

                <div className="flex-1 border-b border-line-soft"/>

                <div className="flex justify-between items-center">
                    <div className="flex items-center justify-around gap-2">
                        <span className="size-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold text-[13px] ">{`${user?.firstName[0]}${user?.lastName[0]}`}</span>
                        <div className="text-xs">
                            <p className="font-bold text-ink">{`${user?.firstName} ${user?.lastName}`}</p>
                            <p className="text-ink-muted">{ROLE_LABELS[user?.role]}</p>
                        </div>
                    </div>
                    <button type="button" title="se deconnecter" area-label="se deconnecter" className="size-9 grid place-items-center rounded-lg text-ink-muted hover:bg-canvas hover:text-ink transition-colors" onClick={logout}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4.5">
                            <path d="M15 4h-6a2 2 0 00-2 2v12a2 2 0 002 2h6" />
                            <path d="M17 9l3 3-3 3" />
                            <path d="M20 12h-9" />
                        </svg>
                    </button>
                </div>
            </nav>
           
            <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line-soft bg-surface sm:hidden ">

                <div className={`grid grid-cols-${cols} gap-1 py-2 px-2 place-items-center`}>

                    
                    {nav.items.map(item =>{
                        return(
                            <NavLink
                                to={item.to} end
                                key={item.to}
                                className={({ isActive }) =>
                                    isActive
                                        ? `${navBase} bg-brand-100 text-brand-700 font-semibold`
                                        : `${navBase} text-ink-muted font-medium hover:bg-canvas hover:text-brand-900`
                                }
                            >
                                <div className="flex flex-col gap-1 items-center">
                                    {ICONS[item.icon]}
                                    
                                </div>
                                
                            </NavLink>
                        )
                    })}
                    
                    <button type="button" title="se deconnecter" area-label="se deconnecter" className="size-9 grid place-items-center rounded-lg text-ink-muted hover:bg-canvas hover:text-ink transition-colors" onClick={logout}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
                            strokeLinecap="round" strokeLinejoin="round"
                            aria-hidden="true" className="size-4.5">
                            <path d="M15 4h-6a2 2 0 00-2 2v12a2 2 0 002 2h6" />
                            <path d="M17 9l3 3-3 3" />
                            <path d="M20 12h-9" />
                        </svg>
                    </button>

                </div>
            </nav>
            <main className="grow min-w-0">
                <Outlet/>
            </main>
        </div>
    )
}

export default AppLayout 