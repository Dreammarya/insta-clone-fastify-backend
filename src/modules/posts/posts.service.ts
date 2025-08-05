import { FastifyInstance } from "fastify";

export async function getAllPosts(fastify: FastifyInstance) {
  return fastify.transactions.posts.getAll();
}

export async function createPost(
  fastify: FastifyInstance,
  postData: { img_url: string; caption: string }
) {
  return fastify.transactions.posts.create(postData);
}
