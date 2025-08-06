"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reelsRoutes = reelsRoutes;
const reels_service_1 = require("./reels.service");
async function reelsRoutes(fastify) {
    // GET /reels/grid - Get all reels
    fastify.get("/reels/grid", async (request, reply) => {
        try {
            const reels = await (0, reels_service_1.getAllReels)(fastify);
            reply.code(200).send(reels);
        }
        catch (error) {
            reply.code(500).send({ error: "Failed to fetch reels" });
        }
    });
}
