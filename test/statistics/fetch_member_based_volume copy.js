import { test } from "node:test"
import assert from 'node:assert/strict';

import { Tefas } from "tefas-scraper-api";

test("Fetches the all members with their corresponding trading volumes", async() => {
    var res = await Tefas.statistics.fetchMemberBasedVolume(50, 2026);

    assert(Object.keys(res).length > 0);
});

