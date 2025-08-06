import { FastifyInstance } from "fastify";

export async function getAllReels(fastify: FastifyInstance) {
  return (fastify.transactions as any).reels.getAll();
}

export async function createReel(
  fastify: FastifyInstance,
  reelData: { video_url: string; thumbnail_url: string; caption: string; views?: number }
) {
  return (fastify.transactions as any).reels.create(reelData);
}
