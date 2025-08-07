import { FastifyInstance } from "fastify";
import { fileStorageService } from "../../common/file-storage.service";

export async function getAllPosts(fastify: FastifyInstance) {
  return fastify.transactions.posts.getAll();
}

export async function createPost(
  fastify: FastifyInstance,
  postData: { 
    caption: string; 
    file?: {
      buffer: Buffer;
      filename: string;
    };
  }
) {
  let img_url = "";

  // If a file is provided, save it and get the URL
  if (postData.file) {
    img_url = await fileStorageService.saveFile(postData.file.buffer, postData.file.filename);
  }

  // Create the post with the image URL
  return fastify.transactions.posts.create({
    caption: postData.caption,
    img_url: img_url
  });
}