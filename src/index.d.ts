export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetLinkedinCompanyInput {
	/** 링크드인 회사 주소 (예: https://www.linkedin.com/company/{아이디}) */
	url: string;
}
/** 링크드인 회사 조회 */
export function getLinkedinCompany(input: GetLinkedinCompanyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLinkedinJobInput {
	/** 링크드인 채용공고 주소 (예: https://www.linkedin.com/jobs/view/{번호}) */
	url: string;
}
/** 링크드인 채용공고 조회 */
export function getLinkedinJob(input: GetLinkedinJobInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getLinkedinCompany(input: GetLinkedinCompanyInput, options?: ApickOptions): Promise<ApickResponse>;
	getLinkedinJob(input: GetLinkedinJobInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getLinkedinCompany;
export default main;
