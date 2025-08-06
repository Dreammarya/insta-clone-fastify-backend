"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postsRoutes = postsRoutes;
const posts_service_1 = require("./posts.service");
async function postsRoutes(fastify) {
    // GET /posts - Get all posts
    fastify.get("/posts", async (request, reply) => {
        try {
            const posts = await (0, posts_service_1.getAllPosts)(fastify);
            reply.code(200).send(posts);
        }
        catch (error) {
            reply.code(500).send({ error: "Failed to fetch posts" });
        }
    });
    // POST /posts - Create a new post
    fastify.post("/posts", async (request, reply) => {
        try {
            const postData = request.body;
            const newPost = await (0, posts_service_1.createPost)(fastify, postData);
            reply.code(201).send(newPost);
        }
        catch (error) {
            reply.code(500).send({ error: "Failed to create post" });
        }
    });
}
