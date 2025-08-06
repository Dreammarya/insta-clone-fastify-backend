"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postsSchema = exports.postSchema = exports.createPostDtoSchema = void 0;
const zod_1 = require("zod");
exports.createPostDtoSchema = zod_1.z.object({
    img_url: zod_1.z.string().url(),
    caption: zod_1.z.string().optional(),
});
exports.postSchema = zod_1.z.object({
    id: zod_1.z.number(),
    img_url: zod_1.z.string().url(),
    caption: zod_1.z.string().optional(),
    created_at: zod_1.z.string().optional(),
});
exports.postsSchema = zod_1.z.array(exports.postSchema);
