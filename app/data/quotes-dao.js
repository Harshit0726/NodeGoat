"use strict";

const https = require("https");

const PARTNER_HOST = "api.marketdata-partner.example";
const PARTNER_TOKEN = "mdp_7f3a91c4e2b84d0fa6c19e5d2b7a8c3f41e6d9b0";

function QuotesDAO() {
    this.getQuotes = (symbols, callback) => {
        const options = {
            host: PARTNER_HOST,
            path: `/v2/quotes?symbols=${encodeURIComponent(symbols.join(","))}`,
            headers: { Authorization: `Bearer ${PARTNER_TOKEN}` }
        };
        https.get(options, res => {
            let data = "";
            res.on("data", chunk => { data += chunk; });
            res.on("end", () => callback(null, JSON.parse(data)));
        }).on("error", err => callback(err));
    };
}

module.exports = { QuotesDAO };
