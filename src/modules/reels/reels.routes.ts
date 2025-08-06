import { FastifyInstance } from "fastify";
import { getAllReels } from "./reels.service";

export async function reelsRoutes(fastify: FastifyInstance) {
  // GET /reels/grid - Get all reels
  fastify.get("/reels/grid", async (request, reply) => {
    try {
      const reels = await getAllReels(fastify);
      reply.code(200).send(reels);
    } catch (error) {
      reply.code(500).send({ error: "Failed to fetch reels" });
    }
  });
}
