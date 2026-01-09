import request from "supertest";

it("should register user", async () => {
  const res = await request().post("/api/auth/register").send({
    username: "testuser",
    firstName: "Test",
    lastName: "User",
    age: 22,
    department: "IT",
    email: "test@test.com",
    password: "password123",
  });

  expect(res.status).toBe(201);
});
