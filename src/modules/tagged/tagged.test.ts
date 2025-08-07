import Fastify from "fastify";
import { taggedRoutes } from "./tagged.routes";

describe("GET /tagged/grid", () => {
  it("should return a list of tagged posts with a 200 status code", async () => {
    const app = Fastify();
    const mockTaggedPosts = [
      {
        id: 1,
        post_id: 1,
        img_url: "http://example.com/tagged1.jpg",
        caption: "Tagged post 1",
        tagged_by: "user123",
        created_at: "2025-01-01T00:00:00Z",
      },
      {
        id: 2,
        post_id: 2,
        img_url: "http://example.com/tagged2.jpg",
        caption: "Tagged post 2",
        tagged_by: "user456",
        created_at: "2025-01-02T00:00:00Z",
      },
    ];

    app.decorate("transactions", {
      posts: {
        create: jest.fn(),
        getAll: jest.fn(),
        getById: jest.fn(),
      },
      reels: {
        getAll: jest.fn(),
        create: jest.fn(),
      },
      tagged: {
        getAll: jest.fn().mockReturnValue(mockTaggedPosts),
        create: jest.fn(),
      },
    } as any);

    app.register(taggedRoutes);

    const response = await app.inject({
      method: "GET",
      url: "/tagged/grid",
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(mockTaggedPosts);
  });
});
