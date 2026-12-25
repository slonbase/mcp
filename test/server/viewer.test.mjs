// What the design relies on: a viewer's API key reads, and slonbase refuses its changes.
import assert from "node:assert/strict";
import { before, test } from "node:test";

const { TEST_URL, TEST_EMAIL, TEST_PASSWORD } = process.env;

async function api(method, path, token, body) {
  const res = await fetch(TEST_URL + path, {
    method,
    headers: { "content-type": "application/json", ...(token ? { authorization: token } : {}) },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}

let owner, viewer, note;

before(async () => {
  const login = await api("POST", "/api/collections/_superusers/auth-with-password", null, {
    identity: TEST_EMAIL,
    password: TEST_PASSWORD,
  });
  assert.equal(login.status, 200);
  owner = login.body.token;
  const fields = [{ name: "title", type: "text" }];
  assert.equal((await api("POST", "/api/collections", owner, { name: "notes", type: "base", fields })).status, 200);
  note = (await api("POST", "/api/collections/notes/records", owner, { title: "first" })).body;
  viewer = (await api("POST", "/api/team/keys", owner, { name: "mcp", role: "viewer" })).body.key;
  assert.ok(viewer);
});

test("a viewer key reads collections and records", async () => {
  assert.equal((await api("GET", "/api/collections/notes", viewer)).body.name, "notes");
  const list = await api("GET", "/api/collections/notes/records", viewer);
  assert.deepEqual(list.body.items.map((item) => item.title), ["first"]);
});

test("slonbase refuses a viewer key's changes", async () => {
  const record = `/api/collections/notes/records/${note.id}`;
  const superuser = { email: "new@example.com", password: "new-password-1", passwordConfirm: "new-password-1" };
  for (const [method, path, body] of [
    ["POST", "/api/collections/notes/records", { title: "second" }],
    ["PATCH", record, { title: "changed" }],
    ["DELETE", record],
    ["POST", "/api/collections/_superusers/records", superuser],
    ["PATCH", "/api/settings", { meta: { appName: "changed" } }],
    ["DELETE", "/api/collections/notes"],
  ]) {
    assert.equal((await api(method, path, viewer, body)).status, 403, `${method} ${path}`);
  }
  assert.equal((await api("GET", record, owner)).body.title, "first");
});
