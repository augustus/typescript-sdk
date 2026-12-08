// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AccountTransfers extends APIResource {
  /**
   * Moves money between two of your own accounts in the same currency, without a
   * counterparty. The transfer is `pending` while the debit is processing, `sent`
   * once the money leaves the source account, and `completed` when it arrives on the
   * target account.
   *
   * @example
   * ```ts
   * const accountTransfer =
   *   await client.accountTransfers.create({
   *     amount: '100.50',
   *     currency: 'USD',
   *     source_account_id:
   *       '550e8400-e29b-41d4-a716-44665544000b',
   *     target_account_id:
   *       '550e8400-e29b-41d4-a716-44665544000c',
   *   });
   * ```
   */
  create(
    body: AccountTransferCreateParams,
    options?: RequestOptions,
  ): APIPromise<AccountTransferCreateResponse> {
    return this._client.post('/v1/account_transfers', { body, ...options });
  }

  /**
   * Retrieves a transfer between your own accounts by ID.
   *
   * @example
   * ```ts
   * const accountTransfer =
   *   await client.accountTransfers.retrieve(
   *     '550e8400-e29b-41d4-a716-446655440010',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AccountTransferRetrieveResponse> {
    return this._client.get(path`/v1/account_transfers/${id}`, options);
  }

  /**
   * Returns a paginated list of transfers between your own accounts, newest first.
   * Filter by status, or by an account on either side of the transfer.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const accountTransferListResponse of client.accountTransfers.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: AccountTransferListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AccountTransferListResponsesCursorPage, AccountTransferListResponse> {
    return this._client.getAPIList('/v1/account_transfers', CursorPage<AccountTransferListResponse>, {
      query,
      ...options,
    });
  }
}

export type AccountTransferListResponsesCursorPage = CursorPage<AccountTransferListResponse>;

export interface AccountTransferCreateResponse {
  /**
   * Unique identifier of the account transfer.
   */
  id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ISO 8601 UTC timestamp when the account transfer completed, or null.
   */
  completed_at: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was created.
   */
  created_at: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: AccountTransferCreateResponse.Failure | null;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ID of the account the money is taken from.
   */
  source_account_id: string;

  /**
   * Current status of the account transfer.
   */
  status: 'pending' | 'sent' | 'completed' | 'failed' | 'returned';

  /**
   * ID of the account the money is sent to.
   */
  target_account_id: string;

  /**
   * Resource type discriminator.
   */
  type: 'account_transfer';

  /**
   * Free text attached to the transfer. It appears on the transactions of both
   * accounts. Null when none was given.
   */
  unstructured_remittance_information: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was last updated.
   */
  updated_at: string;
}

export namespace AccountTransferCreateResponse {
  /**
   * Failure details when status is failed, otherwise null.
   */
  export interface Failure {
    /**
     * Failure code.
     */
    code:
      | 'account_closed'
      | 'account_blocked'
      | 'insufficient_funds'
      | 'invalid_account_format'
      | 'invalid_routing_number'
      | 'invalid_instruction'
      | 'invalid_amount'
      | 'invalid_time'
      | 'duplicate_transaction'
      | 'payee_verification_failed'
      | 'return_not_possible'
      | 'system_error'
      | 'provider_system_error'
      | 'rejected_by_correspondent_bank'
      | 'blocked_by_review'
      | 'unknown';

    /**
     * Human-readable description of the failure.
     */
    message: string;

    /**
     * Whether the account transfer can be retried.
     */
    retry: boolean;
  }
}

export interface AccountTransferRetrieveResponse {
  /**
   * Unique identifier of the account transfer.
   */
  id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ISO 8601 UTC timestamp when the account transfer completed, or null.
   */
  completed_at: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was created.
   */
  created_at: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: AccountTransferRetrieveResponse.Failure | null;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ID of the account the money is taken from.
   */
  source_account_id: string;

  /**
   * Current status of the account transfer.
   */
  status: 'pending' | 'sent' | 'completed' | 'failed' | 'returned';

  /**
   * ID of the account the money is sent to.
   */
  target_account_id: string;

  /**
   * Resource type discriminator.
   */
  type: 'account_transfer';

  /**
   * Free text attached to the transfer. It appears on the transactions of both
   * accounts. Null when none was given.
   */
  unstructured_remittance_information: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was last updated.
   */
  updated_at: string;
}

export namespace AccountTransferRetrieveResponse {
  /**
   * Failure details when status is failed, otherwise null.
   */
  export interface Failure {
    /**
     * Failure code.
     */
    code:
      | 'account_closed'
      | 'account_blocked'
      | 'insufficient_funds'
      | 'invalid_account_format'
      | 'invalid_routing_number'
      | 'invalid_instruction'
      | 'invalid_amount'
      | 'invalid_time'
      | 'duplicate_transaction'
      | 'payee_verification_failed'
      | 'return_not_possible'
      | 'system_error'
      | 'provider_system_error'
      | 'rejected_by_correspondent_bank'
      | 'blocked_by_review'
      | 'unknown';

    /**
     * Human-readable description of the failure.
     */
    message: string;

    /**
     * Whether the account transfer can be retried.
     */
    retry: boolean;
  }
}

export interface AccountTransferListResponse {
  /**
   * Unique identifier of the account transfer.
   */
  id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ISO 8601 UTC timestamp when the account transfer completed, or null.
   */
  completed_at: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was created.
   */
  created_at: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: AccountTransferListResponse.Failure | null;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ID of the account the money is taken from.
   */
  source_account_id: string;

  /**
   * Current status of the account transfer.
   */
  status: 'pending' | 'sent' | 'completed' | 'failed' | 'returned';

  /**
   * ID of the account the money is sent to.
   */
  target_account_id: string;

  /**
   * Resource type discriminator.
   */
  type: 'account_transfer';

  /**
   * Free text attached to the transfer. It appears on the transactions of both
   * accounts. Null when none was given.
   */
  unstructured_remittance_information: string | null;

  /**
   * ISO 8601 UTC timestamp when the account transfer was last updated.
   */
  updated_at: string;
}

export namespace AccountTransferListResponse {
  /**
   * Failure details when status is failed, otherwise null.
   */
  export interface Failure {
    /**
     * Failure code.
     */
    code:
      | 'account_closed'
      | 'account_blocked'
      | 'insufficient_funds'
      | 'invalid_account_format'
      | 'invalid_routing_number'
      | 'invalid_instruction'
      | 'invalid_amount'
      | 'invalid_time'
      | 'duplicate_transaction'
      | 'payee_verification_failed'
      | 'return_not_possible'
      | 'system_error'
      | 'provider_system_error'
      | 'rejected_by_correspondent_bank'
      | 'blocked_by_review'
      | 'unknown';

    /**
     * Human-readable description of the failure.
     */
    message: string;

    /**
     * Whether the account transfer can be retried.
     */
    retry: boolean;
  }
}

export interface AccountTransferCreateParams {
  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * Currency of the transfer. Must match the currency of both accounts.
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * ID of the account to take the money from. It must belong to you.
   */
  source_account_id: string;

  /**
   * ID of the account to send the money to. It must belong to you.
   */
  target_account_id: string;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata?: { [key: string]: string } | null;

  /**
   * Free text attached to the transfer. It appears on the transactions of both
   * accounts.
   */
  unstructured_remittance_information?: string | null;
}

export interface AccountTransferListParams extends CursorPageParams {
  /**
   * Filter by an account on either side: transfers from it or to it.
   */
  account_id?: string;

  /**
   * Filter by account transfer status.
   */
  status?: 'pending' | 'sent' | 'completed' | 'failed' | 'returned';
}

export declare namespace AccountTransfers {
  export {
    type AccountTransferCreateResponse as AccountTransferCreateResponse,
    type AccountTransferRetrieveResponse as AccountTransferRetrieveResponse,
    type AccountTransferListResponse as AccountTransferListResponse,
    type AccountTransferListResponsesCursorPage as AccountTransferListResponsesCursorPage,
    type AccountTransferCreateParams as AccountTransferCreateParams,
    type AccountTransferListParams as AccountTransferListParams,
  };
}
