import { applySellFifo } from "./dzien3";
import { describe, expect, test } from "@jest/globals";

describe("applySellFifo module", () => {
    test("12 AAPL.US stocks cost 2799.6", () => {
        expect(applySellFifo("AAPL.US", 12).cost.toString()).toBe("2799.6")
    })
})