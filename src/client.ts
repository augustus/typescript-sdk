// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import { RequestSigner } from './lib/request-signing';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import { AbstractPage, type CursorPageParams, CursorPageResponse } from './core/pagination';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  AccountHolderCreateParams,
  AccountHolderCreateResponse,
  AccountHolderListParams,
  AccountHolderListResponse,
  AccountHolderListResponsesCursorPage,
  AccountHolderRetrieveResponse,
  AccountHolderUpdateParams,
  AccountHolderUpdateResponse,
  AccountHolders,
} from './resources/account-holders';
import {
  AccountProgramListParams,
  AccountProgramListResponse,
  AccountProgramListResponsesCursorPage,
  AccountProgramRetrieveBalanceParams,
  AccountProgramRetrieveBalanceResponse,
  AccountProgramRetrieveResponse,
  AccountPrograms,
} from './resources/account-programs';
import {
  AccountTransferCreateParams,
  AccountTransferCreateResponse,
  AccountTransferListParams,
  AccountTransferListResponse,
  AccountTransferListResponsesCursorPage,
  AccountTransferRetrieveResponse,
  AccountTransfers,
} from './resources/account-transfers';
import {
  AccountCloseParams,
  AccountCloseResponse,
  AccountCreateParams,
  AccountCreateResponse,
  AccountFreezeResponse,
  AccountListParams,
  AccountListResponse,
  AccountListResponsesCursorPage,
  AccountRetrieveBalanceParams,
  AccountRetrieveBalanceResponse,
  AccountRetrieveResponse,
  AccountUnfreezeResponse,
  Accounts,
} from './resources/accounts';
import { APIKeyIntrospectResponse, APIKeys } from './resources/api-keys';
import { APIVersionListResponse, APIVersions } from './resources/api-versions';
import {
  ConversionCreateParams,
  ConversionCreateResponse,
  ConversionListParams,
  ConversionListResponse,
  ConversionListResponsesCursorPage,
  ConversionRetrieveResponse,
  Conversions,
} from './resources/conversions';
import {
  Counterparties,
  CounterpartyActivateResponse,
  CounterpartyCreateParams,
  CounterpartyCreateResponse,
  CounterpartyListParams,
  CounterpartyListResponse,
  CounterpartyListResponsesCursorPage,
  CounterpartyRetrieveResponse,
  CounterpartyUpdateParams,
  CounterpartyUpdateResponse,
} from './resources/counterparties';
import {
  DepositListParams,
  DepositListResponse,
  DepositListResponsesCursorPage,
  DepositRetrieveResponse,
  Deposits,
} from './resources/deposits';
import {
  EventListParams,
  EventListResponse,
  EventListResponsesCursorPage,
  EventRetrieveResponse,
  Events,
} from './resources/events';
import {
  PayoutTrackingEventListParams,
  PayoutTrackingEventListResponse,
  PayoutTrackingEventListResponsesCursorPage,
  PayoutTrackingEventRetrieveResponse,
  PayoutTrackingEvents,
} from './resources/payout-tracking-events';
import {
  PayoutCreateParams,
  PayoutCreateResponse,
  PayoutListParams,
  PayoutListResponse,
  PayoutListResponsesCursorPage,
  PayoutRetrieveProofOfPaymentResponse,
  PayoutRetrieveResponse,
  Payouts,
} from './resources/payouts';
import {
  ReturnCreateParams,
  ReturnCreateResponse,
  ReturnListParams,
  ReturnListResponse,
  ReturnListResponsesCursorPage,
  ReturnRetrieveProofOfPaymentResponse,
  ReturnRetrieveResponse,
  Returns,
} from './resources/returns';
import { ScopeListResponse, Scopes } from './resources/scopes';
import {
  TransactionListParams,
  TransactionListResponse,
  TransactionListResponsesCursorPage,
  TransactionRetrieveResponse,
  Transactions,
} from './resources/transactions';
import {
  WebhookDeliveries,
  WebhookDeliveryListParams,
  WebhookDeliveryListResponse,
  WebhookDeliveryListResponsesCursorPage,
  WebhookDeliveryRedeliverResponse,
  WebhookDeliveryRetrieveResponse,
} from './resources/webhook-deliveries';
import {
  WebhookSubscriptionCreateParams,
  WebhookSubscriptionCreateResponse,
  WebhookSubscriptionDeleteResponse,
  WebhookSubscriptionListParams,
  WebhookSubscriptionListResponse,
  WebhookSubscriptionListResponsesCursorPage,
  WebhookSubscriptionRetrieveResponse,
  WebhookSubscriptionSendTestEventResponse,
  WebhookSubscriptionUpdateParams,
  WebhookSubscriptionUpdateResponse,
  WebhookSubscriptions,
} from './resources/webhook-subscriptions';
import {
  AccountActivatedWebhookEvent,
  AccountClosedWebhookEvent,
  AccountFrozenWebhookEvent,
  AccountHolderActiveWebhookEvent,
  AccountHolderClosedWebhookEvent,
  AccountTransferCompletedWebhookEvent,
  AccountTransferCreatedWebhookEvent,
  AccountTransferFailedWebhookEvent,
  AccountTransferReturnedWebhookEvent,
  AccountUnfrozenWebhookEvent,
  ConversionCompletedWebhookEvent,
  ConversionCreatedWebhookEvent,
  ConversionFailedWebhookEvent,
  CounterpartyActiveWebhookEvent,
  CounterpartyBlockedWebhookEvent,
  CounterpartyPendingWebhookEvent,
  CounterpartyRejectedWebhookEvent,
  CounterpartyUnblockedWebhookEvent,
  CounterpartyUpdatedWebhookEvent,
  DepositSettledWebhookEvent,
  PayoutFailedWebhookEvent,
  PayoutInitiatedWebhookEvent,
  PayoutReturnedWebhookEvent,
  PayoutSentWebhookEvent,
  PayoutSubmittedWebhookEvent,
  PayoutTrackingEventCreatedWebhookEvent,
  PingTestWebhookEvent,
  ReturnFailedWebhookEvent,
  ReturnInitiatedWebhookEvent,
  ReturnReturnedWebhookEvent,
  ReturnSentWebhookEvent,
  ReturnSubmittedWebhookEvent,
  UnwrapWebhookEvent,
  Webhooks,
} from './resources/webhooks';
import { Quotes } from './resources/quotes/quotes';
import { Simulations } from './resources/simulations/simulations';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

const environments = {
  production: 'https://api.augustus.com',
  sandbox: 'https://api.sandbox.augustus.com',
};
type Environment = keyof typeof environments;

export interface ClientOptions {
  /**
   * Unencrypted PKCS#8 Ed25519, P-256 or ML-DSA-87 private PEM key for automatic request signing.
   * Defaults to process.env['AUGUSTUS_SIGNING_PRIVATE_KEY']. Kept client-side.
   * Pass null to disable signing on a client created with withOptions().
   */
  signingPrivateKey?: string | null | undefined;

  /**
   * Bearer token for the Augustus Banking API
   */
  apiKey?: string | undefined;

  /**
   * Webhook signing secret for verifying webhook signatures
   */
  webhookKey?: string | null | undefined;

  /**
   * Augustus Banking API version to pin requests to. When unset, the server uses the version pinned to your API key, falling back to the latest published version.
   */
  apiVersion?: string | null | undefined;

  /**
   * Specifies the environment to use for the API.
   *
   * Each environment maps to a different base URL:
   * - `production` corresponds to `https://api.augustus.com`
   * - `sandbox` corresponds to `https://api.sandbox.augustus.com`
   */
  environment?: Environment | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['AUGUSTUS_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['AUGUSTUS_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Augustus API.
 */
export class Augustus {
  apiKey: string;
  webhookKey: string | null;
  apiVersion: string | null;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;
  #requestSigner: RequestSigner | undefined;

  /**
   * API Client for interfacing with the Augustus API.
   *
   * @param {string | undefined} [opts.apiKey=process.env['AUGUSTUS_API_KEY'] ?? undefined]
   * @param {string | null | undefined} [opts.webhookKey=process.env['AUGUSTUS_WEBHOOK_KEY'] ?? null]
   * @param {string | null | undefined} [opts.apiVersion=process.env['AUGUSTUS_API_VERSION'] ?? null]
   * @param {Environment} [opts.environment=production] - Specifies the environment URL to use for the API.
   * @param {string} [opts.baseURL=process.env['AUGUSTUS_BASE_URL'] ?? https://api.augustus.com] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    signingPrivateKey = readEnv('AUGUSTUS_SIGNING_PRIVATE_KEY'),
    baseURL = readEnv('AUGUSTUS_BASE_URL'),
    apiKey = readEnv('AUGUSTUS_API_KEY'),
    webhookKey = readEnv('AUGUSTUS_WEBHOOK_KEY') ?? null,
    apiVersion = readEnv('AUGUSTUS_API_VERSION') ?? null,
    ...opts
  }: ClientOptions = {}) {
    if (apiKey === undefined) {
      throw new Errors.AugustusError(
        "The AUGUSTUS_API_KEY environment variable is missing or empty; either provide it, or instantiate the Augustus client with an apiKey option, like new Augustus({ apiKey: 'My API Key' }).",
      );
    }

    const options: ClientOptions = {
      apiKey,
      webhookKey,
      apiVersion,
      ...opts,
      baseURL,
      environment: opts.environment ?? 'production',
    };

    if (baseURL && opts.environment) {
      throw new Errors.AugustusError(
        'Ambiguous URL; The `baseURL` option (or AUGUSTUS_BASE_URL env var) and the `environment` option are given. If you want to use the environment you must pass baseURL: null',
      );
    }

    this.baseURL = options.baseURL || environments[options.environment || 'production'];
    this.timeout = options.timeout ?? Augustus.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('AUGUSTUS_LOG'), "process.env['AUGUSTUS_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('AUGUSTUS_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this.#requestSigner = signingPrivateKey == null ? undefined : new RequestSigner(signingPrivateKey);
    this._options = options;
    this.idempotencyHeader = 'Idempotency-Key';

    this.apiKey = apiKey;
    this.webhookKey = webhookKey;
    this.apiVersion = apiVersion;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      environment: options.environment ? options.environment : undefined,
      baseURL: options.environment ? undefined : this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      apiKey: this.apiKey,
      webhookKey: this.webhookKey,
      apiVersion: this.apiVersion,
      ...options,
    });
    if (options.signingPrivateKey === undefined) client.#requestSigner = this.#requestSigner;
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== environments[this._options.environment || 'production'];
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    return buildHeaders([{ Authorization: `Bearer ${this.apiKey}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });
    await this.#requestSigner?.sign(req, url, 'authorization');

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as Augustus, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
        'api-version': this.apiVersion,
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static Augustus = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static AugustusError = Errors.AugustusError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  webhooks: API.Webhooks = new API.Webhooks(this);
  payouts: API.Payouts = new API.Payouts(this);
  payoutTrackingEvents: API.PayoutTrackingEvents = new API.PayoutTrackingEvents(this);
  deposits: API.Deposits = new API.Deposits(this);
  simulations: API.Simulations = new API.Simulations(this);
  transactions: API.Transactions = new API.Transactions(this);
  conversions: API.Conversions = new API.Conversions(this);
  accountTransfers: API.AccountTransfers = new API.AccountTransfers(this);
  quotes: API.Quotes = new API.Quotes(this);
  accounts: API.Accounts = new API.Accounts(this);
  accountPrograms: API.AccountPrograms = new API.AccountPrograms(this);
  accountHolders: API.AccountHolders = new API.AccountHolders(this);
  counterparties: API.Counterparties = new API.Counterparties(this);
  returns: API.Returns = new API.Returns(this);
  webhookSubscriptions: API.WebhookSubscriptions = new API.WebhookSubscriptions(this);
  events: API.Events = new API.Events(this);
  webhookDeliveries: API.WebhookDeliveries = new API.WebhookDeliveries(this);
  apiVersions: API.APIVersions = new API.APIVersions(this);
  scopes: API.Scopes = new API.Scopes(this);
  apiKeys: API.APIKeys = new API.APIKeys(this);
}

Augustus.Webhooks = Webhooks;
Augustus.Payouts = Payouts;
Augustus.PayoutTrackingEvents = PayoutTrackingEvents;
Augustus.Deposits = Deposits;
Augustus.Simulations = Simulations;
Augustus.Transactions = Transactions;
Augustus.Conversions = Conversions;
Augustus.AccountTransfers = AccountTransfers;
Augustus.Quotes = Quotes;
Augustus.Accounts = Accounts;
Augustus.AccountPrograms = AccountPrograms;
Augustus.AccountHolders = AccountHolders;
Augustus.Counterparties = Counterparties;
Augustus.Returns = Returns;
Augustus.WebhookSubscriptions = WebhookSubscriptions;
Augustus.Events = Events;
Augustus.WebhookDeliveries = WebhookDeliveries;
Augustus.APIVersions = APIVersions;
Augustus.Scopes = Scopes;
Augustus.APIKeys = APIKeys;

export declare namespace Augustus {
  export type RequestOptions = Opts.RequestOptions;

  export import CursorPage = Pagination.CursorPage;
  export { type CursorPageParams as CursorPageParams, type CursorPageResponse as CursorPageResponse };

  export {
    Webhooks as Webhooks,
    type PayoutInitiatedWebhookEvent as PayoutInitiatedWebhookEvent,
    type PayoutSubmittedWebhookEvent as PayoutSubmittedWebhookEvent,
    type PayoutSentWebhookEvent as PayoutSentWebhookEvent,
    type PayoutFailedWebhookEvent as PayoutFailedWebhookEvent,
    type PayoutReturnedWebhookEvent as PayoutReturnedWebhookEvent,
    type ReturnInitiatedWebhookEvent as ReturnInitiatedWebhookEvent,
    type ReturnSubmittedWebhookEvent as ReturnSubmittedWebhookEvent,
    type ReturnSentWebhookEvent as ReturnSentWebhookEvent,
    type ReturnFailedWebhookEvent as ReturnFailedWebhookEvent,
    type ReturnReturnedWebhookEvent as ReturnReturnedWebhookEvent,
    type DepositSettledWebhookEvent as DepositSettledWebhookEvent,
    type ConversionCreatedWebhookEvent as ConversionCreatedWebhookEvent,
    type ConversionCompletedWebhookEvent as ConversionCompletedWebhookEvent,
    type ConversionFailedWebhookEvent as ConversionFailedWebhookEvent,
    type AccountHolderActiveWebhookEvent as AccountHolderActiveWebhookEvent,
    type AccountHolderClosedWebhookEvent as AccountHolderClosedWebhookEvent,
    type AccountActivatedWebhookEvent as AccountActivatedWebhookEvent,
    type AccountUnfrozenWebhookEvent as AccountUnfrozenWebhookEvent,
    type AccountFrozenWebhookEvent as AccountFrozenWebhookEvent,
    type AccountClosedWebhookEvent as AccountClosedWebhookEvent,
    type CounterpartyPendingWebhookEvent as CounterpartyPendingWebhookEvent,
    type CounterpartyActiveWebhookEvent as CounterpartyActiveWebhookEvent,
    type CounterpartyRejectedWebhookEvent as CounterpartyRejectedWebhookEvent,
    type CounterpartyBlockedWebhookEvent as CounterpartyBlockedWebhookEvent,
    type CounterpartyUnblockedWebhookEvent as CounterpartyUnblockedWebhookEvent,
    type CounterpartyUpdatedWebhookEvent as CounterpartyUpdatedWebhookEvent,
    type PayoutTrackingEventCreatedWebhookEvent as PayoutTrackingEventCreatedWebhookEvent,
    type AccountTransferCreatedWebhookEvent as AccountTransferCreatedWebhookEvent,
    type AccountTransferCompletedWebhookEvent as AccountTransferCompletedWebhookEvent,
    type AccountTransferFailedWebhookEvent as AccountTransferFailedWebhookEvent,
    type AccountTransferReturnedWebhookEvent as AccountTransferReturnedWebhookEvent,
    type PingTestWebhookEvent as PingTestWebhookEvent,
    type UnwrapWebhookEvent as UnwrapWebhookEvent,
  };

  export {
    Payouts as Payouts,
    type PayoutCreateResponse as PayoutCreateResponse,
    type PayoutRetrieveResponse as PayoutRetrieveResponse,
    type PayoutListResponse as PayoutListResponse,
    type PayoutRetrieveProofOfPaymentResponse as PayoutRetrieveProofOfPaymentResponse,
    type PayoutListResponsesCursorPage as PayoutListResponsesCursorPage,
    type PayoutCreateParams as PayoutCreateParams,
    type PayoutListParams as PayoutListParams,
  };

  export {
    PayoutTrackingEvents as PayoutTrackingEvents,
    type PayoutTrackingEventRetrieveResponse as PayoutTrackingEventRetrieveResponse,
    type PayoutTrackingEventListResponse as PayoutTrackingEventListResponse,
    type PayoutTrackingEventListResponsesCursorPage as PayoutTrackingEventListResponsesCursorPage,
    type PayoutTrackingEventListParams as PayoutTrackingEventListParams,
  };

  export {
    Deposits as Deposits,
    type DepositRetrieveResponse as DepositRetrieveResponse,
    type DepositListResponse as DepositListResponse,
    type DepositListResponsesCursorPage as DepositListResponsesCursorPage,
    type DepositListParams as DepositListParams,
  };

  export { Simulations as Simulations };

  export {
    Transactions as Transactions,
    type TransactionRetrieveResponse as TransactionRetrieveResponse,
    type TransactionListResponse as TransactionListResponse,
    type TransactionListResponsesCursorPage as TransactionListResponsesCursorPage,
    type TransactionListParams as TransactionListParams,
  };

  export {
    Conversions as Conversions,
    type ConversionCreateResponse as ConversionCreateResponse,
    type ConversionRetrieveResponse as ConversionRetrieveResponse,
    type ConversionListResponse as ConversionListResponse,
    type ConversionListResponsesCursorPage as ConversionListResponsesCursorPage,
    type ConversionCreateParams as ConversionCreateParams,
    type ConversionListParams as ConversionListParams,
  };

  export {
    AccountTransfers as AccountTransfers,
    type AccountTransferCreateResponse as AccountTransferCreateResponse,
    type AccountTransferRetrieveResponse as AccountTransferRetrieveResponse,
    type AccountTransferListResponse as AccountTransferListResponse,
    type AccountTransferListResponsesCursorPage as AccountTransferListResponsesCursorPage,
    type AccountTransferCreateParams as AccountTransferCreateParams,
    type AccountTransferListParams as AccountTransferListParams,
  };

  export { Quotes as Quotes };

  export {
    Accounts as Accounts,
    type AccountCreateResponse as AccountCreateResponse,
    type AccountRetrieveResponse as AccountRetrieveResponse,
    type AccountListResponse as AccountListResponse,
    type AccountCloseResponse as AccountCloseResponse,
    type AccountFreezeResponse as AccountFreezeResponse,
    type AccountRetrieveBalanceResponse as AccountRetrieveBalanceResponse,
    type AccountUnfreezeResponse as AccountUnfreezeResponse,
    type AccountListResponsesCursorPage as AccountListResponsesCursorPage,
    type AccountCreateParams as AccountCreateParams,
    type AccountListParams as AccountListParams,
    type AccountCloseParams as AccountCloseParams,
    type AccountRetrieveBalanceParams as AccountRetrieveBalanceParams,
  };

  export {
    AccountPrograms as AccountPrograms,
    type AccountProgramRetrieveResponse as AccountProgramRetrieveResponse,
    type AccountProgramListResponse as AccountProgramListResponse,
    type AccountProgramRetrieveBalanceResponse as AccountProgramRetrieveBalanceResponse,
    type AccountProgramListResponsesCursorPage as AccountProgramListResponsesCursorPage,
    type AccountProgramListParams as AccountProgramListParams,
    type AccountProgramRetrieveBalanceParams as AccountProgramRetrieveBalanceParams,
  };

  export {
    AccountHolders as AccountHolders,
    type AccountHolderCreateResponse as AccountHolderCreateResponse,
    type AccountHolderRetrieveResponse as AccountHolderRetrieveResponse,
    type AccountHolderUpdateResponse as AccountHolderUpdateResponse,
    type AccountHolderListResponse as AccountHolderListResponse,
    type AccountHolderListResponsesCursorPage as AccountHolderListResponsesCursorPage,
    type AccountHolderCreateParams as AccountHolderCreateParams,
    type AccountHolderUpdateParams as AccountHolderUpdateParams,
    type AccountHolderListParams as AccountHolderListParams,
  };

  export {
    Counterparties as Counterparties,
    type CounterpartyCreateResponse as CounterpartyCreateResponse,
    type CounterpartyRetrieveResponse as CounterpartyRetrieveResponse,
    type CounterpartyUpdateResponse as CounterpartyUpdateResponse,
    type CounterpartyListResponse as CounterpartyListResponse,
    type CounterpartyActivateResponse as CounterpartyActivateResponse,
    type CounterpartyListResponsesCursorPage as CounterpartyListResponsesCursorPage,
    type CounterpartyCreateParams as CounterpartyCreateParams,
    type CounterpartyUpdateParams as CounterpartyUpdateParams,
    type CounterpartyListParams as CounterpartyListParams,
  };

  export {
    Returns as Returns,
    type ReturnCreateResponse as ReturnCreateResponse,
    type ReturnRetrieveResponse as ReturnRetrieveResponse,
    type ReturnListResponse as ReturnListResponse,
    type ReturnRetrieveProofOfPaymentResponse as ReturnRetrieveProofOfPaymentResponse,
    type ReturnListResponsesCursorPage as ReturnListResponsesCursorPage,
    type ReturnCreateParams as ReturnCreateParams,
    type ReturnListParams as ReturnListParams,
  };

  export {
    WebhookSubscriptions as WebhookSubscriptions,
    type WebhookSubscriptionCreateResponse as WebhookSubscriptionCreateResponse,
    type WebhookSubscriptionRetrieveResponse as WebhookSubscriptionRetrieveResponse,
    type WebhookSubscriptionUpdateResponse as WebhookSubscriptionUpdateResponse,
    type WebhookSubscriptionListResponse as WebhookSubscriptionListResponse,
    type WebhookSubscriptionDeleteResponse as WebhookSubscriptionDeleteResponse,
    type WebhookSubscriptionSendTestEventResponse as WebhookSubscriptionSendTestEventResponse,
    type WebhookSubscriptionListResponsesCursorPage as WebhookSubscriptionListResponsesCursorPage,
    type WebhookSubscriptionCreateParams as WebhookSubscriptionCreateParams,
    type WebhookSubscriptionUpdateParams as WebhookSubscriptionUpdateParams,
    type WebhookSubscriptionListParams as WebhookSubscriptionListParams,
  };

  export {
    Events as Events,
    type EventRetrieveResponse as EventRetrieveResponse,
    type EventListResponse as EventListResponse,
    type EventListResponsesCursorPage as EventListResponsesCursorPage,
    type EventListParams as EventListParams,
  };

  export {
    WebhookDeliveries as WebhookDeliveries,
    type WebhookDeliveryRetrieveResponse as WebhookDeliveryRetrieveResponse,
    type WebhookDeliveryListResponse as WebhookDeliveryListResponse,
    type WebhookDeliveryRedeliverResponse as WebhookDeliveryRedeliverResponse,
    type WebhookDeliveryListResponsesCursorPage as WebhookDeliveryListResponsesCursorPage,
    type WebhookDeliveryListParams as WebhookDeliveryListParams,
  };

  export { APIVersions as APIVersions, type APIVersionListResponse as APIVersionListResponse };

  export { Scopes as Scopes, type ScopeListResponse as ScopeListResponse };

  export { APIKeys as APIKeys, type APIKeyIntrospectResponse as APIKeyIntrospectResponse };
}
