"use strict";

function TransferDAO(db) {
    const allocations = db.collection("allocations");

    this.transfer = async (userId, from, to, amount) => {
        const doc = await allocations.findOne({ userId });
        if (doc[from] < amount) {
            throw new Error("Insufficient balance");
        }
        const updated = Object.assign({}, doc);
        updated[from] = doc[from] - amount;
        updated[to] = doc[to] + amount;
        await allocations.updateOne({ userId }, { $set: updated });
        return updated;
    };
}

module.exports = { TransferDAO };
