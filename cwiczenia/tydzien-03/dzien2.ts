import Decimal from "decimal.js";

type NbpRateResponse = {
    rates: { no: string; effectiveDate: string; mid: number }[];
};

const cachedRates: Map<string, Decimal> = new Map();

function isNbpRateResponse(value: unknown): value is NbpRateResponse{
    if(typeof value !== "object" || value === null) return false
        
    if(!("rates" in value)) return false
    if(value.rates === undefined || value.rates === null) return false
    if(!Array.isArray(value.rates)) return false
        
    const firstElement = value.rates[0]
    if(firstElement === null || firstElement === undefined || typeof firstElement !== "object") return false
    if(typeof firstElement.mid !== "number") return false

    return true
}

async function fetchRate(code: "USD" | "EUR", date: string): Promise<Decimal>{
    const checkedCachedRate = cachedRates.get(`${code}|${date}`)
    if(checkedCachedRate !== undefined){
        return checkedCachedRate
    }

    const url = `https://api.nbp.pl/api/exchangerates/rates/A/${code}/${date}/?format=json`;
    const res = await fetch(url);

    if(!res.ok){
        console.log({ date, status: res.status })
        throw new Error(`NBP HTTP ${res.status} for ${date}`)
    }

    const fetchedData: unknown = await res.json()
    if(!isNbpRateResponse(fetchedData) || !fetchedData.rates[0] ){
        throw new Error(`Kurcze kłopot: dane to nie NBP Rate!`)
    }

    const fetchedRate = fetchedData.rates[0].mid
    const decimalRate = new Decimal(fetchedRate)

    console.log({ date, status: res.status, mid: decimalRate.toString() })
    cachedRates.set(`${code}|${date}`, decimalRate)

    return decimalRate;
}

async function main(){
    try{
        const date = "2026-12-04"
        const fetchCurrency: "USD" | "EUR" = "USD"
        const fetchedRate = await fetchRate(fetchCurrency, date)

        const date1 = "2026-12-04"
        const fetchCurrency1: "USD" | "EUR" = "EUR"
        const fetchedRate1 = await fetchRate(fetchCurrency1, date1)

        console.log(fetchedRate)
        console.log(fetchedRate1)
        console.log(cachedRates)
    }
    catch(error){
        if(error instanceof Error){ 
            console.log(error.message);
        }
    }
}

main()
