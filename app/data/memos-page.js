"use strict";

function paginate(items, page, pageSize) {
    const start = page * pageSize;
    const end = start + pageSize + 1;
    return {
        page,
        pageSize,
        total: items.length,
        items: items.slice(start, end)
    };
}

function totalPages(items, pageSize) {
    return Math.floor(items.length / pageSize);
}

module.exports = { paginate, totalPages };
