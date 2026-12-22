// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Deposits extends APIResource {
  /**
   * Retrieves a deposit by ID.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<DepositRetrieveResponse> {
    return this._client.get(path`/v1/deposits/${id}`, options);
  }

  /**
   * Lists deposits for the merchant with cursor-based pagination.
   */
  list(
    query: DepositListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DepositListResponsesCursorPage, DepositListResponse> {
    return this._client.getAPIList('/v1/deposits', CursorPage<DepositListResponse>, { query, ...options });
  }
}

export type DepositListResponsesCursorPage = CursorPage<DepositListResponse>;

export interface DepositRetrieveResponse {
  /**
   * Unique identifier of the deposit.
   */
  id: string;

  /**
   * ID of the account that was credited with the deposit.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * Sender of the deposit as the payment rail reported it, or null when the API
   * cannot show the address. Set also when counterparty_id is null. For ACH,
   * account_holder_name is the company name of the originator, up to 16 characters,
   * and can be the name of a bank or payment provider.
   */
  counterparty: DepositRetrieveResponse.Counterparty | null;

  /**
   * ID of the counterparty that sent the money, or null when not known.
   */
  counterparty_id: string | null;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Payment scheme or blockchain used for the deposit, or null when unknown.
   */
  rail:
    | 'sepa'
    | 'sepa_instant'
    | 'faster_payments'
    | 'swift'
    | 'internal'
    | 'target'
    | 'ach'
    | 'fedwire'
    | 'chips'
    | 'bitcoin'
    | 'bitcoin_testnet4'
    | 'ethereum'
    | 'ethereum_sepolia'
    | 'solana'
    | 'solana_devnet'
    | 'polygon'
    | 'polygon_amoy'
    | null;

  /**
   * Array of deposit return IDs associated with this deposit.
   */
  returns: Array<string>;

  /**
   * ISO 8601 UTC timestamp when the deposit was settled.
   */
  settled_at: string;

  /**
   * Current status of the deposit.
   */
  status: 'settled';

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  tracking_reference: DepositRetrieveResponse.TrackingReference | null;

  /**
   * Transaction hash for crypto deposits, or null when not known. Only blockchain
   * rails support this field.
   */
  tx_hash: string | null;

  /**
   * Resource type discriminator.
   */
  type: 'deposit';

  /**
   * Unstructured remittance information attached to the transfer. Not all rails
   * support this field.
   */
  unstructured_remittance_information: string | null;
}

export namespace DepositRetrieveResponse {
  /**
   * Sender of the deposit as the payment rail reported it, or null when the API
   * cannot show the address. Set also when counterparty_id is null. For ACH,
   * account_holder_name is the company name of the originator, up to 16 characters,
   * and can be the name of a bank or payment provider.
   */
  export interface Counterparty {
    /**
     * Financial address of the counterparty, as the payment rail reported it.
     */
    financial_address:
      | Counterparty.ReportedAbaFinancialAddress
      | Counterparty.IbanFinancialAddress
      | Counterparty.SortCodeFinancialAddress
      | Counterparty.ReportedBicFinancialAddress
      | Counterparty.CryptoWalletFinancialAddress;

    /**
     * Physical address of the counterparty.
     */
    physical_address: Counterparty.PhysicalAddress | null;
  }

  export namespace Counterparty {
    export interface ReportedAbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number, or null when the rail did not report it. ACH does not carry
       * the account number of the sender.
       */
      account_number: string | null;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * ABA routing number (9 digits).
       */
      routing_number: string;

      /**
       * Discriminator for ABA wire financial address.
       */
      type: 'aba';
    }

    export interface IbanFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * Bank Identifier Code, or null if not provided.
       */
      bic: string | null;

      /**
       * International Bank Account Number.
       */
      iban: string;

      /**
       * Discriminator for IBAN financial address.
       */
      type: 'iban';
    }

    export interface SortCodeFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * UK account number (8 digits).
       */
      account_number: string;

      /**
       * UK sort code (6 digits).
       */
      sort_code: string;

      /**
       * Discriminator for UK sort code financial address.
       */
      type: 'sort_code';
    }

    export interface ReportedBicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number, or null when the rail did not report it. A
       * SWIFT payment can name the bank of the sender without an account.
       */
      account_number: string | null;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * ISO 9362 Bank Identifier Code (8 or 11 characters).
       */
      bic: string;

      /**
       * Domestic bank or branch code where the destination country uses one (for example
       * the BSB in Australia), or null.
       */
      local_bank_code: string | null;

      /**
       * Discriminator for BIC + local account financial address.
       */
      type: 'bic';
    }

    export interface CryptoWalletFinancialAddress {
      /**
       * Wallet address on the specified blockchain.
       */
      address: string;

      /**
       * Blockchain network for the crypto wallet.
       */
      blockchain:
        | 'bitcoin'
        | 'ethereum'
        | 'solana'
        | 'polygon'
        | 'bitcoin_testnet4'
        | 'ethereum_sepolia'
        | 'solana_devnet'
        | 'polygon_amoy';

      /**
       * Discriminator for crypto wallet financial address.
       */
      type: 'crypto_wallet';
    }

    /**
     * Physical address of the counterparty.
     */
    export interface PhysicalAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code:
        | 'AF'
        | 'AL'
        | 'DZ'
        | 'AS'
        | 'AD'
        | 'AO'
        | 'AI'
        | 'AQ'
        | 'AG'
        | 'AR'
        | 'AM'
        | 'AW'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BS'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BZ'
        | 'BJ'
        | 'BM'
        | 'BT'
        | 'BO'
        | 'BA'
        | 'BW'
        | 'BV'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'BF'
        | 'BI'
        | 'KH'
        | 'CM'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CF'
        | 'TD'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'KM'
        | 'CG'
        | 'CD'
        | 'CK'
        | 'CR'
        | 'CI'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DM'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'GQ'
        | 'ER'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FJ'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GA'
        | 'GM'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
        | 'GD'
        | 'GP'
        | 'GU'
        | 'GT'
        | 'GN'
        | 'GW'
        | 'GY'
        | 'HT'
        | 'HM'
        | 'VA'
        | 'HN'
        | 'HK'
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JM'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LY'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MO'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'ML'
        | 'MT'
        | 'MH'
        | 'MQ'
        | 'MR'
        | 'MU'
        | 'YT'
        | 'MX'
        | 'FM'
        | 'MD'
        | 'MC'
        | 'MN'
        | 'MS'
        | 'MA'
        | 'MZ'
        | 'MM'
        | 'NA'
        | 'NR'
        | 'NP'
        | 'NL'
        | 'NC'
        | 'NZ'
        | 'NI'
        | 'NE'
        | 'NG'
        | 'NU'
        | 'NF'
        | 'MP'
        | 'MK'
        | 'NO'
        | 'OM'
        | 'PK'
        | 'PW'
        | 'PS'
        | 'PA'
        | 'PG'
        | 'PY'
        | 'PE'
        | 'PH'
        | 'PN'
        | 'PL'
        | 'PT'
        | 'PR'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RU'
        | 'RW'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'ST'
        | 'SA'
        | 'SN'
        | 'SC'
        | 'SL'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'SB'
        | 'SO'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SR'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'SY'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'TV'
        | 'UG'
        | 'UA'
        | 'AE'
        | 'GB'
        | 'US'
        | 'UM'
        | 'UY'
        | 'UZ'
        | 'VU'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'YE'
        | 'ZM'
        | 'ZW'
        | 'AX'
        | 'BQ'
        | 'CW'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'SX'
        | 'SS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  export interface TrackingReference {
    /**
     * Tracking reference type: UETR, IMAD, ACH trace number, or CHIPS sequence number.
     */
    type: 'uetr' | 'imad' | 'trace_number' | 'chips_sequence_number';

    /**
     * Rail-provided tracking identifier.
     */
    value: string;
  }
}

export interface DepositListResponse {
  /**
   * Unique identifier of the deposit.
   */
  id: string;

  /**
   * ID of the account that was credited with the deposit.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * Sender of the deposit as the payment rail reported it, or null when the API
   * cannot show the address. Set also when counterparty_id is null. For ACH,
   * account_holder_name is the company name of the originator, up to 16 characters,
   * and can be the name of a bank or payment provider.
   */
  counterparty: DepositListResponse.Counterparty | null;

  /**
   * ID of the counterparty that sent the money, or null when not known.
   */
  counterparty_id: string | null;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Payment scheme or blockchain used for the deposit, or null when unknown.
   */
  rail:
    | 'sepa'
    | 'sepa_instant'
    | 'faster_payments'
    | 'swift'
    | 'internal'
    | 'target'
    | 'ach'
    | 'fedwire'
    | 'chips'
    | 'bitcoin'
    | 'bitcoin_testnet4'
    | 'ethereum'
    | 'ethereum_sepolia'
    | 'solana'
    | 'solana_devnet'
    | 'polygon'
    | 'polygon_amoy'
    | null;

  /**
   * Array of deposit return IDs associated with this deposit.
   */
  returns: Array<string>;

  /**
   * ISO 8601 UTC timestamp when the deposit was settled.
   */
  settled_at: string;

  /**
   * Current status of the deposit.
   */
  status: 'settled';

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  tracking_reference: DepositListResponse.TrackingReference | null;

  /**
   * Transaction hash for crypto deposits, or null when not known. Only blockchain
   * rails support this field.
   */
  tx_hash: string | null;

  /**
   * Resource type discriminator.
   */
  type: 'deposit';

  /**
   * Unstructured remittance information attached to the transfer. Not all rails
   * support this field.
   */
  unstructured_remittance_information: string | null;
}

export namespace DepositListResponse {
  /**
   * Sender of the deposit as the payment rail reported it, or null when the API
   * cannot show the address. Set also when counterparty_id is null. For ACH,
   * account_holder_name is the company name of the originator, up to 16 characters,
   * and can be the name of a bank or payment provider.
   */
  export interface Counterparty {
    /**
     * Financial address of the counterparty, as the payment rail reported it.
     */
    financial_address:
      | Counterparty.ReportedAbaFinancialAddress
      | Counterparty.IbanFinancialAddress
      | Counterparty.SortCodeFinancialAddress
      | Counterparty.ReportedBicFinancialAddress
      | Counterparty.CryptoWalletFinancialAddress;

    /**
     * Physical address of the counterparty.
     */
    physical_address: Counterparty.PhysicalAddress | null;
  }

  export namespace Counterparty {
    export interface ReportedAbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number, or null when the rail did not report it. ACH does not carry
       * the account number of the sender.
       */
      account_number: string | null;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * ABA routing number (9 digits).
       */
      routing_number: string;

      /**
       * Discriminator for ABA wire financial address.
       */
      type: 'aba';
    }

    export interface IbanFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * Bank Identifier Code, or null if not provided.
       */
      bic: string | null;

      /**
       * International Bank Account Number.
       */
      iban: string;

      /**
       * Discriminator for IBAN financial address.
       */
      type: 'iban';
    }

    export interface SortCodeFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * UK account number (8 digits).
       */
      account_number: string;

      /**
       * UK sort code (6 digits).
       */
      sort_code: string;

      /**
       * Discriminator for UK sort code financial address.
       */
      type: 'sort_code';
    }

    export interface ReportedBicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number, or null when the rail did not report it. A
       * SWIFT payment can name the bank of the sender without an account.
       */
      account_number: string | null;

      /**
       * Whether the account is a checking or a savings account, or null if not provided.
       */
      account_type: 'checking' | 'savings' | null;

      /**
       * ISO 9362 Bank Identifier Code (8 or 11 characters).
       */
      bic: string;

      /**
       * Domestic bank or branch code where the destination country uses one (for example
       * the BSB in Australia), or null.
       */
      local_bank_code: string | null;

      /**
       * Discriminator for BIC + local account financial address.
       */
      type: 'bic';
    }

    export interface CryptoWalletFinancialAddress {
      /**
       * Wallet address on the specified blockchain.
       */
      address: string;

      /**
       * Blockchain network for the crypto wallet.
       */
      blockchain:
        | 'bitcoin'
        | 'ethereum'
        | 'solana'
        | 'polygon'
        | 'bitcoin_testnet4'
        | 'ethereum_sepolia'
        | 'solana_devnet'
        | 'polygon_amoy';

      /**
       * Discriminator for crypto wallet financial address.
       */
      type: 'crypto_wallet';
    }

    /**
     * Physical address of the counterparty.
     */
    export interface PhysicalAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code:
        | 'AF'
        | 'AL'
        | 'DZ'
        | 'AS'
        | 'AD'
        | 'AO'
        | 'AI'
        | 'AQ'
        | 'AG'
        | 'AR'
        | 'AM'
        | 'AW'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BS'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BZ'
        | 'BJ'
        | 'BM'
        | 'BT'
        | 'BO'
        | 'BA'
        | 'BW'
        | 'BV'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'BF'
        | 'BI'
        | 'KH'
        | 'CM'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CF'
        | 'TD'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'KM'
        | 'CG'
        | 'CD'
        | 'CK'
        | 'CR'
        | 'CI'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DM'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'GQ'
        | 'ER'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FJ'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GA'
        | 'GM'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
        | 'GD'
        | 'GP'
        | 'GU'
        | 'GT'
        | 'GN'
        | 'GW'
        | 'GY'
        | 'HT'
        | 'HM'
        | 'VA'
        | 'HN'
        | 'HK'
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JM'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KP'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LY'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MO'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'ML'
        | 'MT'
        | 'MH'
        | 'MQ'
        | 'MR'
        | 'MU'
        | 'YT'
        | 'MX'
        | 'FM'
        | 'MD'
        | 'MC'
        | 'MN'
        | 'MS'
        | 'MA'
        | 'MZ'
        | 'MM'
        | 'NA'
        | 'NR'
        | 'NP'
        | 'NL'
        | 'NC'
        | 'NZ'
        | 'NI'
        | 'NE'
        | 'NG'
        | 'NU'
        | 'NF'
        | 'MP'
        | 'MK'
        | 'NO'
        | 'OM'
        | 'PK'
        | 'PW'
        | 'PS'
        | 'PA'
        | 'PG'
        | 'PY'
        | 'PE'
        | 'PH'
        | 'PN'
        | 'PL'
        | 'PT'
        | 'PR'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RU'
        | 'RW'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'ST'
        | 'SA'
        | 'SN'
        | 'SC'
        | 'SL'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'SB'
        | 'SO'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SR'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'SY'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'TV'
        | 'UG'
        | 'UA'
        | 'AE'
        | 'GB'
        | 'US'
        | 'UM'
        | 'UY'
        | 'UZ'
        | 'VU'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'YE'
        | 'ZM'
        | 'ZW'
        | 'AX'
        | 'BQ'
        | 'CW'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'SX'
        | 'SS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  export interface TrackingReference {
    /**
     * Tracking reference type: UETR, IMAD, ACH trace number, or CHIPS sequence number.
     */
    type: 'uetr' | 'imad' | 'trace_number' | 'chips_sequence_number';

    /**
     * Rail-provided tracking identifier.
     */
    value: string;
  }
}

export interface DepositListParams extends CursorPageParams {
  /**
   * Filter to these currency codes. Use a separate `currencies` query parameter for
   * each value (e.g. `?currencies=EUR&currencies=USD`).
   */
  currencies?: Array<'EUR' | 'GBP' | 'USD' | 'USDC'>;

  /**
   * Filter by deposit rail.
   */
  rail?:
    | 'sepa'
    | 'sepa_instant'
    | 'faster_payments'
    | 'swift'
    | 'internal'
    | 'target'
    | 'ach'
    | 'fedwire'
    | 'chips'
    | 'bitcoin'
    | 'bitcoin_testnet4'
    | 'ethereum'
    | 'ethereum_sepolia'
    | 'solana'
    | 'solana_devnet'
    | 'polygon'
    | 'polygon_amoy';

  settled_at?: DepositListParams.SettledAt;
}

export namespace DepositListParams {
  export interface SettledAt {
    /**
     * Include deposits whose settled_at is greater than or equal to this ISO 8601
     * timestamp.
     */
    gte?: string;

    /**
     * Include deposits whose settled_at is less than or equal to this ISO 8601
     * timestamp.
     */
    lte?: string;
  }
}

export declare namespace Deposits {
  export {
    type DepositRetrieveResponse as DepositRetrieveResponse,
    type DepositListResponse as DepositListResponse,
    type DepositListResponsesCursorPage as DepositListResponsesCursorPage,
    type DepositListParams as DepositListParams,
  };
}
