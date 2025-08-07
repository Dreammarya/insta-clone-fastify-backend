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

  // POST /posts - Create a new post with optional file upload
  fastify.post("/posts", async (request, reply) => {
    try {
      // Handle multipart form data
      const data = await request.file();
      
      if (data) {
        // If file is uploaded
        const buffer = await data.toBuffer();
        const postData = {
          caption: data.fields.caption?.value as string || "",
          file: {
            buffer: buffer,
            filename: data.filename
          }
        };
        
        const newPost = await createPost(fastify, postData);
        reply.code(201).send(newPost);
      } else {
        // If no file, handle as JSON (backward compatibility)
        const postData = request.body as { caption: string };
        const newPost = await createPost(fastify, { caption: postData.caption });
        reply.code(201).send(newPost);
      }
    } catch (error) {
      console.error("Error creating post:", error);
      reply.code(500).send({ error: "Failed to create post" });
    }
  });
}