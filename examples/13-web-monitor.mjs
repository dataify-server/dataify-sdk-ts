import { loadDataifySdk } from "./_load-sdk.mjs";
import { getApiKey, optionalEnv, printSummary } from "./_helpers.mjs";

const { DataifyClient } = await loadDataifySdk();
const client = new DataifyClient({ apiKey: getApiKey() });
const url = optionalEnv("DATAIFY_TEST_URL") || "https://example.com";

const created = await client.webMonitor.createJob({
  url,
  schedule_type: 1,
  interval_seconds: 3600,
  timezone: "UTC",
  country: "US",
  diff_modes: "auto",
  retention_days: 30,
});
printSummary("Web Monitor create", created);

const jobs = await client.webMonitor.listJobs({ page: 1, page_size: 10 });
printSummary("Web Monitor jobs", jobs);

const records = await client.webMonitor.listRecords({ page: 1, page_size: 10 });
printSummary("Web Monitor records", records);
