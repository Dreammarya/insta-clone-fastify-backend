import { z } from "zod";

export const taggedPostSchema = z.object({
  id: z.number(),
  post_id: z.number(),
  img_url: z.string().url(),
  caption: z.string().nullable(),
  tagged_by: z.string(),
  created_at: z.string(),
});

export const taggedPostsSchema = z.array(taggedPostSchema);

export interface TaggedPost {
  id: number;
  post_id: number;
  img_url: string;
  caption: string | null;
  tagged_by: string;
  created_at: string;
}

export interface CreateTaggedPostData {
  post_id: number;
  img_url: string;
  caption?: string | null;
  tagged_by: string;
}
