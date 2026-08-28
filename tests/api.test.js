"use strict";

const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

function listen() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => resolve(server));
  });
}

test("GET /health returns ok", async () => {
  const server = await listen();
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, "ok");
  server.close();
});

test("POST /api/v1/users creates a user", async () => {
  const server = await listen();
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/api/v1/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Christian Tibeng", email: "christian@example.com" }),
  });
  assert.strictEqual(res.status, 201);
  const body = await res.json();
  assert.strictEqual(body.name, "Christian Tibeng");
  server.close();
});

test("POST /api/v1/users rejects missing fields", async () => {
  const server = await listen();
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/api/v1/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "No Email" }),
  });
  assert.strictEqual(res.status, 400);
  server.close();
});

test("GET /api/v1/users/:id returns 404 for unknown user", async () => {
  const server = await listen();
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/api/v1/users/9999`);
  assert.strictEqual(res.status, 404);
  server.close();
});

test("unknown route returns 404", async () => {
  const server = await listen();
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/does-not-exist`);
  assert.strictEqual(res.status, 404);
  server.close();
});
