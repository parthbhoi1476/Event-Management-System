import { test } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import app from "../app.js";
import pool from "../config/db.js";

test("EventFlow HTTP API (isolated database stub)", async (t) => {
  process.env.JWT_SECRET = "test-only-secret-not-for-deployment";
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const token = jwt.sign({ id: 1, email: "alice@example.test", role: "user" }, process.env.JWT_SECRET);
  const originalQuery = pool.query;
  let calls = [];
  pool.query = async (sql, args) => {
    calls.push({ sql, args });
    if (sql.includes("FROM events ORDER BY")) return [[{ id: 7, title: "Sample event" }]];
    if (sql.includes("FROM events WHERE id")) return [[]];
    if (sql.includes("SELECT event_id, user_email")) return [[{ event_id: 7, user_email: "bob@example.test" }]];
    if (sql.includes("FROM bookings b")) return [[]];
    if (sql.includes("FROM users WHERE email")) return [[{ id: 1, email: "alice@example.test" }]];
    throw new Error("Unexpected query in test");
  };
  t.after(async () => {
    pool.query = originalQuery;
    await new Promise((resolve) => server.close(resolve));
    await pool.end();
  });
  const request = async (path, options = {}) => {
    const { authorized = false, method = "GET", body, bearer } = options;
    const headers = { "Content-Type": "application/json" };
    if (authorized || bearer) headers.Authorization = `Bearer ${bearer || token}`;
    const res = await fetch(base + path, { method, headers, ...(body ? { body: JSON.stringify(body) } : {}) });
    return { status: res.status, body: await res.json() };
  };
  await t.test("health and unknown routes", async () => {
    assert.equal((await request("/")).status, 200);
    assert.equal((await request("/does-not-exist")).status, 404);
  });
  await t.test("public event list and missing event", async () => {
    const result = await request("/api/events");
    assert.equal(result.status, 200);
    assert.equal(result.body[0].title, "Sample event");
    assert.equal((await request("/api/events/999")).status, 404);
  });
  await t.test("missing and invalid token; non-admin cannot access admin API", async () => {
    assert.equal((await request("/api/booking")).status, 401);
    assert.equal((await request("/api/booking", { bearer: "invalid" })).status, 403);
    assert.equal((await request("/api/admin/stats", { authorized: true })).status, 403);
  });
  await t.test("invalid registration and login payloads", async () => {
    for (const path of ["/api/auth/register", "/api/auth/login"]) {
      assert.equal((await request(path, { method: "POST", body: {} })).status, 400);
    }
  });
  await t.test("booking list is scoped to the authenticated account", async () => {
    calls = [];
    assert.equal((await request("/api/booking", { authorized: true })).status, 200);
    assert.deepEqual(calls[0].args, ["alice@example.test"]);
    assert.match(calls[0].sql, /WHERE b.user_email = \?/);
    calls = [];
    assert.equal((await request("/api/booking?email=bob@example.test", { authorized: true })).status, 403);
    assert.equal(calls.length, 0);
  });
  await t.test("cannot book or cancel for another attendee", async () => {
    calls = [];
    const result = await request("/api/booking", {
      authorized: true, method: "POST", body: { userEmail: "bob@example.test", eventId: 7 }
    });
    assert.equal(result.status, 403);
    assert.equal(calls.length, 0);
    assert.equal((await request("/api/booking/12", { authorized: true, method: "DELETE" })).status, 403);
    assert.equal(calls.length, 1);
  });
  await t.test("cannot read or update another profile", async () => {
    calls = [];
    for (const method of ["GET", "PUT"]) {
      assert.equal((await request("/api/users/bob@example.test", { authorized: true, method, ...(method === "PUT" ? { body: {} } : {}) })).status, 403);
    }
    assert.equal(calls.length, 0);
    assert.equal((await request("/api/users/alice@example.test", { authorized: true })).status, 200);
  });
});
