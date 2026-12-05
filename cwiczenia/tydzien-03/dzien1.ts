import { validateImport, type ImportError } from '../tydzien-02/csv'
import { transactions } from "../tydzien-1/dane";

async function delayMs(ms: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitAndDouble(n: number): Promise<number> {
    await delayMs(50);
    return n * 2;
}

async function main() {
    const zadanko = await waitAndDouble(2)
    console.log(zadanko);   
}

main();

function countByReason(errors: ImportError[]): Partial<Record<string, number>>{
    const errorCounter: Partial<Record<string, number>> = {}
    for(const error of errors){
        errorCounter[error.reason] = (errorCounter[error.reason] ?? 0) + 1;
    }
    
    return errorCounter;
}

const result = validateImport();
console.log("Count by reason: ", countByReason(result.errors));

function pluckId<T extends { id: number }>(items: T[]): number[]{
    return items.map((t) => t.id)
}

console.log(pluckId(transactions))