"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllReels = getAllReels;
exports.createReel = createReel;
async function getAllReels(fastify) {
    return fastify.transactions.reels.getAll();
}
async function createReel(fastify, reelData) {
    return fastify.transactions.reels.create(reelData);
}
