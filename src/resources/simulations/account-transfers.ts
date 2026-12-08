// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class AccountTransfers extends APIResource {
  /**
   * Releases a held (sandbox) account transfer so it runs to completion normally.
   * Only a transfer that is still held can be continued. This endpoint is
   * unavailable in live production.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulations.accountTransfers.continue(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  continue(id: string, options?: RequestOptions): APIPromise<AccountTransferContinueResponse> {
    return this._client.post(path`/v1/simulations/account_transfers/${id}/continue`, options);
  }

  /**
   * Fails a held (sandbox) account transfer before any money moves. Only a transfer
   * that is still held can be failed. This endpoint is unavailable in live
   * production.
   *
   * @example
   * ```ts
   * const response =
   *   await client.simulations.accountTransfers.fail(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  fail(id: string, options?: RequestOptions): APIPromise<AccountTransferFailResponse> {
    return this._client.post(path`/v1/simulations/account_transfers/${id}/fail`, options);
  }
}

export interface AccountTransferContinueResponse {
  /**
   * Account transfer whose execution is being simulated.
   */
  account_transfer_id: string;

  /**
   * Resource type discriminator.
   */
  type: 'account_transfer_simulation';
}

export interface AccountTransferFailResponse {
  /**
   * Account transfer whose execution is being simulated.
   */
  account_transfer_id: string;

  /**
   * Resource type discriminator.
   */
  type: 'account_transfer_simulation';
}

export declare namespace AccountTransfers {
  export {
    type AccountTransferContinueResponse as AccountTransferContinueResponse,
    type AccountTransferFailResponse as AccountTransferFailResponse,
  };
}
