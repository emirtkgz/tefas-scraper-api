import { test } from "node:test"
import assert from 'node:assert/strict';

import { Tefas } from "tefas-scraper-api";

test("Fetches the all funds with their corresponding trading volumes", async() => {
    var res = await Tefas.statistics.fetchFundBasedVolume(50, 2026);

    assert(Object.keys(res).length > 0);
});

