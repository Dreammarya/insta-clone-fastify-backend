"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const reels_routes_1 = require("./reels.routes");
describe("GET /reels/grid", () => {
    it("should return a list of reels with a 200 status code", async () => {
        const app = (0, fastify_1.default)();
        const mockReels = [
            {
                id: 1,
                video_url: "http://example.com/video1.mp4",
                thumbnail_url: "http://example.com/thumb1.png",
                caption: "Reel 1",
                views: 100,
            },
            {
                id: 2,
                video_url: "http://example.com/video2.mp4",
                thumbnail_url: "http://example.com/thumb2.png",
                caption: "Reel 2",
                views: 200,
            },
        ];
        app.decorate("transactions", {
            posts: {
                create: jest.fn(),
                getAll: jest.fn(),
                getById: jest.fn(),
            },
            reels: {
                getAll: jest.fn().mockReturnValue(mockReels),
                create: jest.fn(),
            },
        });
        app.register(reels_routes_1.reelsRoutes);
        const response = await app.inject({
            method: "GET",
            url: "/reels/grid",
        });
        expect(response.statusCode).toBe(200);
        expect(JSON.parse(response.payload)).toEqual(mockReels);
    });
});
