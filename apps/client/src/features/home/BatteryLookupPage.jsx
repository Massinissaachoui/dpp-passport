import PassportSearch from "../../components/passports/PassportSearch"
import RecentEvents from "../../components/passports/RecentEvents"
import { getInterventions } from "../../api/passports.js"
import { useEffect, useState } from "react"


function BatteryLookupPage(){

    const [passports, setPassports] = useState([]);

    useEffect(()=>{
        getInterventions()
                        .then(setPassports)
                        .catch((err)=>console.log(err))
    },[])

  
    return(
        <main className="px-4 sm:px-8 py-10">
            <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
                <PassportSearch/>
                <RecentEvents
                events={passports}
                emptyMessage="Vous n'avez aucune intervention."
                />
            </div>
        </main>
    )
}

export default BatteryLookupPage