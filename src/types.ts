export type Primitive = string | number | boolean | null | undefined;
export type JsonObject = Record<string, unknown>;
export type ParamRecord = Record<string, Primitive | Primitive[]>;

export interface DataifyClientOptions {
  apiKey?: string;
  scraperBaseUrl?: string;
  webUnlockerBaseUrl?: string;
  aiWebBaseUrl?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export interface ScraperRunOptions {
  spiderName?: string;
  spiderId: string;
  parameters?: ParamRecord | Array<Record<string, unknown>>;
  universal?: Record<string, unknown>;
  fileName?: string;
  spiderErrors?: boolean | string;
}

export type ScraperTaskStatus = "处理中" | "成功" | "失败";

export type ScraperDownloadType = "json" | "csv" | "xlsx";

export interface TaskStatusResponse {
  data: {
    task_id: string;
    status: ScraperTaskStatus;
  };
  code: 200;
}

export interface SerpRunOptions {
  engine: string;
  params?: ParamRecord;
}

export interface WebUnlockerRequest {
  url: string;
  type?: string;
  js_render?: string | boolean;
  block_resources?: string;
  clean_content?: string;
  country?: string;
  headers?: string | Record<string, string>;
  cookies?: string | Record<string, string>;
  wait?: string | number;
  wait_for?: string;
  follow_redirect?: string | boolean;
  isjson?: string | number | boolean;
  [key: string]: unknown;
}

export type AIWebOperation = "search" | "map" | "extract";

export type AIWebFormat = "markdown" | "raw_html" | "clean_html" | "links";

export type AIWebSearchSource = "web" | "news" | "shopping" | "scholar";

export type AIWebTimeRange = "hour" | "day" | "week" | "month" | "year";

export type AIWebDomainFilter = "domain" | "all";

export type AIWebSitemapMode = "skip" | "include" | "only";

export type AIWebOutput = unknown[] | Record<string, unknown> | null;

export interface AIWebExtractOptions {
  formats?: AIWebFormat[];
  only_main_content?: boolean;
  include_tags?: string[];
  exclude_tags?: string[];
  max_age_ms?: number;
  timeout_ms?: number;
  wait_for_ms?: number;
  advanced_mode?: boolean;
  [key: string]: unknown;
}

export interface AIWebBaseRequest {
  unique_id: string;
  [key: string]: unknown;
}

export interface AIWebSearchRequest extends AIWebBaseRequest {
  query: string;
  max_results?: number;
  source?: AIWebSearchSource;
  country?: string;
  language?: string;
  time_range?: AIWebTimeRange;
  extract_content?: boolean;
  extract_options?: AIWebExtractOptions;
}

export interface AIWebMapRequest extends AIWebBaseRequest {
  url: string;
  country?: string;
  domain_filter?: AIWebDomainFilter;
  limit?: number;
  sitemap?: AIWebSitemapMode;
}

export interface AIWebExtractRequest extends AIWebBaseRequest {
  url: string;
  formats?: AIWebFormat[];
  only_main_content?: boolean;
  include_tags?: string[];
  exclude_tags?: string[];
  headers?: Record<string, string>;
  max_age_ms?: number;
  timeout_ms?: number;
  wait_for_ms?: number;
  country?: string;
  advanced_mode?: boolean;
}

export type AIWebRequest = AIWebSearchRequest | AIWebMapRequest | AIWebExtractRequest;

export interface AIWebResponse<T = unknown[]> {
  request_id: string | null;
  outputs: T;
}

export type WebMonitorScheduleType = 1 | 2;
export type WebMonitorSelectorType = "css" | "xpath";
export type WebMonitorDiffMode = "auto" | "text" | "json";
export type WebMonitorJobStatus = 1 | 2 | 3 | 4;
export type WebMonitorCheckStatus = 1 | 2 | 3 | 4;
export type WebMonitorTimeField = "last_check_at" | "next_run_at" | "created_at";
export type WebMonitorTriggerType = 1 | 2;
export type WebMonitorWebhookStatus = 0 | 1 | 2 | 3 | 4;
export type WebMonitorChargeType = 0 | 1 | 2;
export type WebMonitorPauseReason = 0 | 1 | 2;

export interface WebMonitorResponse<T = unknown> {
  success: boolean;
  code: string;
  message: string;
  data?: T;
}

export interface WebMonitorDataResponse<T> extends WebMonitorResponse<T> {
  data: T;
}

export interface WebMonitorCreateData {
  id: number;
  dataify_job_id: string;
  jdata_job_id: string;
  status: WebMonitorJobStatus;
  next_run_at: number;
  created_at: number;
}

export interface WebMonitorJob {
  id: number;
  dataify_job_id: string;
  jdata_job_id: string;
  url: string;
  webhook_url: string;
  timezone: string;
  country: string;
  schedule_type: WebMonitorScheduleType;
  interval_seconds: number;
  cron_expr: string;
  selector: string;
  selector_type: WebMonitorSelectorType;
  diff_modes: WebMonitorDiffMode;
  retention_days: number;
  headers: string;
  mask_enabled: 0 | 1;
  mask_exclude: string;
  status: WebMonitorJobStatus;
  pause_reason: WebMonitorPauseReason;
  last_check_at: number;
  last_check_status: 0 | WebMonitorCheckStatus;
  next_run_at: number;
  last_error: string;
  consecutive_failures: number;
  total_point_cost: string;
  total_credit_cost: string;
  created_at: number;
  updated_at: number;
}

export interface WebMonitorRecord {
  id: number;
  dataify_check_id: string;
  trigger_type: WebMonitorTriggerType;
  check_status: WebMonitorCheckStatus;
  error_msg: string;
  is_baseline: 0 | 1;
  changed: 0 | 1;
  diff_summary: string;
  strategy_used: string;
  point_amount: string;
  credit_amount: string;
  charge_type: WebMonitorChargeType;
  webhook_status: WebMonitorWebhookStatus;
  content_expired: 0 | 1;
  result_url: string;
  diff_url: string;
  checked_at: number;
  created_at: number;
}

export interface WebMonitorListData<T> {
  list: T[];
  total: number;
}

export interface WebMonitorCreateRequest {
  url: string;
  webhook_url?: string;
  schedule_type: WebMonitorScheduleType;
  interval_seconds?: number;
  cron_expr?: string;
  timezone?: string;
  country?: string;
  selector?: string;
  selector_type?: WebMonitorSelectorType;
  diff_modes?: WebMonitorDiffMode;
  retention_days?: number;
  headers?: string | Record<string, string>;
  mask_enabled?: 0 | 1;
  mask_exclude?: string;
  [key: string]: unknown;
}

export interface WebMonitorUpdateRequest {
  id: string;
  url?: string;
  webhook_url?: string;
  timezone?: string;
  country?: string;
  schedule_type?: WebMonitorScheduleType;
  interval_seconds?: number;
  cron_expr?: string;
  selector?: string;
  selector_type?: WebMonitorSelectorType;
  diff_modes?: WebMonitorDiffMode;
  retention_days?: number;
  headers?: string | Record<string, string>;
  mask_enabled?: 0 | 1;
  mask_exclude?: string;
  [key: string]: unknown;
}

export interface WebMonitorIdRequest {
  id: string;
  [key: string]: unknown;
}

export interface WebMonitorListJobsRequest {
  task_id?: string;
  url?: string;
  webhook_url?: string;
  keyword?: string;
  status?: WebMonitorJobStatus;
  time_field?: WebMonitorTimeField;
  start?: number;
  end?: number;
  page?: number;
  page_size?: number;
  [key: string]: unknown;
}

export interface WebMonitorListRecordsRequest {
  job_id?: string;
  check_status?: WebMonitorCheckStatus;
  start?: number;
  end?: number;
  page?: number;
  page_size?: number;
  [key: string]: unknown;
}

export interface ToolSpec {
  kind: "scraper" | "serp";
  methodName: string;
  id: string;
  displayName: string;
  product: string;
  productSign: string;
  spiderName?: string;
  group?: string;
  toolId?: number;
  crawlerId?: number;
  params: string[];
  required?: string[];
  notes?: string;
}
