import assert from "node:assert/strict";
import test from "node:test";

import { DataifyClient } from "../dist/index.js";

function createClient(handler) {
  return new DataifyClient({
    apiKey: "api-key",
    aiWebBaseUrl: "https://ai-web.example",
    fetchImpl: handler,
  });
}

test("webMonitor.createJob posts the create payload and serializes headers", async () => {
  const calls = [];
  const client = createClient(async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({
      success: true,
      code: "OK",
      message: "",
      data: {
        id: 1,
        dataify_job_id: "mwj_test",
        jdata_job_id: "job_test",
        status: 1,
        next_run_at: 1762838400,
        created_at: 1762834800,
      },
    }), { status: 200 });
  });

  const response = await client.webMonitor.createJob({
    url: "https://example.com",
    schedule_type: 1,
    interval_seconds: 3600,
    headers: { "User-Agent": "Dataify SDK" },
  });

  assert.equal(response.data.id, 1);
  assert.equal(calls[0].url, "https://ai-web.example/watch/jobs/create");
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    url: "https://example.com",
    schedule_type: 1,
    interval_seconds: 3600,
    headers: '{"User-Agent":"Dataify SDK"}',
  });
});

test("webMonitor mutation methods use the documented endpoints", async () => {
  const calls = [];
  const client = createClient(async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ success: true, code: "OK", message: "" }), { status: 200 });
  });

  await client.webMonitor.deleteJob({ id: "mwj_delete" });
  await client.webMonitor.resumeJob({ id: "job_resume" });
  await client.webMonitor.pauseJob({ id: "job_pause" });
  await client.webMonitor.updateJob({
    id: "mwj_update",
    interval_seconds: 1800,
    headers: { "X-Test": "1" },
  });

  assert.deepEqual(calls.map((call) => call.url), [
    "https://ai-web.example/watch/jobs/delete",
    "https://ai-web.example/watch/jobs/resume",
    "https://ai-web.example/watch/jobs/pause",
    "https://ai-web.example/watch/jobs/update",
  ]);
  assert.deepEqual(JSON.parse(calls[0].init.body), { id: "mwj_delete" });
  assert.deepEqual(JSON.parse(calls[1].init.body), { id: "job_resume" });
  assert.deepEqual(JSON.parse(calls[2].init.body), { id: "job_pause" });
  assert.deepEqual(JSON.parse(calls[3].init.body), {
    id: "mwj_update",
    interval_seconds: 1800,
    headers: '{"X-Test":"1"}',
  });
});

test("webMonitor list methods post filters and return list data", async () => {
  const calls = [];
  const responses = [
    { success: true, code: "OK", message: "", data: { list: [{ id: 1 }], total: 1 } },
    { success: true, code: "OK", message: "", data: { list: [{ id: 2 }], total: 1 } },
  ];
  const client = createClient(async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify(responses.shift()), { status: 200 });
  });

  const jobs = await client.webMonitor.listJobs({ status: 1, page: 1, page_size: 20 });
  const records = await client.webMonitor.listRecords({ check_status: 2, page: 1, page_size: 10 });

  assert.equal(jobs.data.total, 1);
  assert.equal(records.data.total, 1);
  assert.equal(calls[0].url, "https://ai-web.example/watch/jobs/list");
  assert.equal(calls[1].url, "https://ai-web.example/watch/checks/list");
  assert.deepEqual(JSON.parse(calls[0].init.body), { status: 1, page: 1, page_size: 20 });
  assert.deepEqual(JSON.parse(calls[1].init.body), { check_status: 2, page: 1, page_size: 10 });
});
