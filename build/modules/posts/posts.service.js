"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllPosts = getAllPosts;
exports.createPost = createPost;
async function getAllPosts(fastify) {
    return fastify.transactions.posts.getAll();
}
async function createPost(fastify, postData) {
    return fastify.transactions.posts.create(postData);
}
