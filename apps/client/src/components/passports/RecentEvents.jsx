import { Link } from "react-router-dom"
import { EVENT_STYLES } from "../../config/eventStyle"
import { formatDate } from "../../utils/format.js"

function RecentEvents({title,events, emptyMessage}){
    return(
        <section className="flex flex-col gap-3">
            <header>
                <h2 className="font-semibold text-[15px]">Mes interventions récentes</h2>
            </header>
            
            
                {
                    events.length===0 
                    ? <p className="px-auto text-center text-sm text-ink-muted pt-10">{emptyMessage}</p>
                    : <ul className="bg-surface border border-line-soft rounded-xl divide-y divide-line-soft overflow-y-scroll h-90 scrollbar-thin scrollbar-thumb-brand-900">
                            {events?.map(event=>{
                                return(
                                    
                                        <li key={event?.lifecycleEvents?._id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                                            <time className="w-28 text-ink-muted text-sm tabular-nums">{formatDate(event?.lifecycleEvents?.date)}</time>
                                            <span className="font-mono text-[15px]">{event.identification.upi}</span>
                                            <span className={`${EVENT_STYLES[event?.lifecycleEvents?.type]?.className} rounded-lg text-sm font-medium px-2 ml-4 `}>{EVENT_STYLES[event?.lifecycleEvents?.type]?.label}</span>
                                            <Link to={`/passports/${event._id}`} className="shrink-0 ml-auto font-medium text-brand-700 hover:text-brand-900 animate-colors">Ouvrir</Link>
                                        </li> 
                                )})
                            }
                        </ul>
                }
        </section>
    )
}

export default RecentEvents