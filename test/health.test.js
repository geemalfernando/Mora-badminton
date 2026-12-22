// Smoke test: the app starts and the health endpoint answers without a database.
const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../app");

test("GET /api/health returns ok", async () => {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
  } finally {
    server.close();
  }
});
