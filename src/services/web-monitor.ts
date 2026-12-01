import { runtimePostJson } from "../http.js";
import type { DataifyClient } from "../client.js";
import type {
  WebMonitorCreateData,
  WebMonitorCreateRequest,
  WebMonitorDataResponse,
  WebMonitorIdRequest,
  WebMonitorJob,
  WebMonitorListData,
  WebMonitorListJobsRequest,
  WebMonitorListRecordsRequest,
  WebMonitorRecord,
  WebMonitorResponse,
  WebMonitorUpdateRequest,
} from "../types.js";

const webMonitorPath = {
  create: "/watch/jobs/create",
  delete: "/watch/jobs/delete",
  resume: "/watch/jobs/resume",
  pause: "/watch/jobs/pause",
  listJobs: "/watch/jobs/list",
  listRecords: "/watch/checks/list",
  update: "/watch/jobs/update",
} as const;

export class WebMonitorService {
  constructor(private readonly client: DataifyClient) {}

  createJob<T = WebMonitorCreateData>(params: WebMonitorCreateRequest): Promise<WebMonitorDataResponse<T>> {
    return this.postData<T>(webMonitorPath.create, normalizeMonitorHeaders(params));
  }

  deleteJob(params: WebMonitorIdRequest): Promise<WebMonitorResponse<undefined>> {
    return this.post<undefined>(webMonitorPath.delete, params);
  }

  resumeJob(params: WebMonitorIdRequest): Promise<WebMonitorResponse<undefined>> {
    return this.post<undefined>(webMonitorPath.resume, params);
  }

  pauseJob(params: WebMonitorIdRequest): Promise<WebMonitorResponse<undefined>> {
    return this.post<undefined>(webMonitorPath.pause, params);
  }

  listJobs(params: WebMonitorListJobsRequest = {}): Promise<WebMonitorDataResponse<WebMonitorListData<WebMonitorJob>>> {
    return this.postData(webMonitorPath.listJobs, params);
  }

  listRecords(params: WebMonitorListRecordsRequest = {}): Promise<WebMonitorDataResponse<WebMonitorListData<WebMonitorRecord>>> {
    return this.postData(webMonitorPath.listRecords, params);
  }

  updateJob(params: WebMonitorUpdateRequest): Promise<WebMonitorResponse<undefined>> {
    return this.post<undefined>(webMonitorPath.update, normalizeMonitorHeaders(params));
  }

  private post<T>(path: string, params: Record<string, unknown>): Promise<WebMonitorResponse<T>> {
    return runtimePostJson<WebMonitorResponse<T>>(this.client, this.client.aiWebBaseUrl, path, params);
  }

  private postData<T>(path: string, params: Record<string, unknown>): Promise<WebMonitorDataResponse<T>> {
    return runtimePostJson<WebMonitorDataResponse<T>>(this.client, this.client.aiWebBaseUrl, path, params);
  }
}

function normalizeMonitorHeaders<T extends { headers?: string | Record<string, string> }>(params: T): T {
  if (typeof params.headers !== "object" || params.headers === null) return params;
  return { ...params, headers: JSON.stringify(params.headers) } as T;
}
