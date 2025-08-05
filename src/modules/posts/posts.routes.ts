import { FastifyInstance } from "fastify";
import { getAllPosts, createPost } from "./posts.service";

export async function postsRoutes(fastify: FastifyInstance) {
  // GET /posts - Get all posts
  fastify.get("/posts", async (request, reply) => {
    try {
      const posts = await getAllPosts(fastify);
      reply.code(200).send(posts);
    } catch (error) {
      reply.code(500).send({ error: "Failed to fetch posts" });
    }
  });

  // POST /posts - Create a new post
  fastify.post("/posts", async (request, reply) => {
    try {
      const postData = request.body as { img_url: string; caption: string };
      const newPost = await createPost(fastify, postData);
      reply.code(201).send(newPost);
    } catch (error) {
      reply.code(500).send({ error: "Failed to create post" });
    }
  });
}
