const request = require("supertest");
const express = require("express");
const routes = require("../routes/userRoutes");

const app = express();
app.use(express.json());
app.use("/", routes);

describe("User API", () => {
  it("GET / should return 200 OK", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });

  it("POST /users should create a user", async () => {
    const res = await request(app).post("/users").send({
      name: "Test User",
      email: "testuser@example.com",
      password: "testpass",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe("Test User");
  });

  it("GET /users should return an array", async () => {
    const res = await request(app).get("/users");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /login should authenticate user", async () => {
    const res = await request(app).post("/login").send({
      email: "testuser@example.com",
      password: "testpass",
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Login successful");
  });
});
