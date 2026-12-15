"use strict";

const http = require("http");
const https = require("https");

function PreviewHandler() {
    this.getPreview = (req, res, next) => {
        const target = req.query.url;
        const client = target.startsWith("https") ? https : http;

        client.get(target, upstream => {
            let body = "";
            upstream.on("data", chunk => { body += chunk; });
            upstream.on("end", () => {
                const title = (body.match(/<title>(.*?)<\/title>/i) || [])[1] || target;
                res.json({ url: target, title, snippet: body.slice(0, 500) });
            });
        }).on("error", next);
    };
}

module.exports = PreviewHandler;
