// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class AccountHolders extends APIResource {
  /**
   * Creates a new account holder and starts asynchronous processing.
   *
   * @example
   * ```ts
   * const accountHolder = await client.accountHolders.create({
   *   account_program_id:
   *     '550e8400-e29b-41d4-a716-446655440002',
   *   beneficiary_data: {
   *     country_of_citizenship: 'US',
   *     date_of_birth: '1990-01-15',
   *     identification: { type: 'ssn', value: '123-45-6789' },
   *     legal_name: 'Jordan Rivera',
   *     residential_address: {
   *       city: 'San Francisco',
   *       country_code: 'US',
   *       line_1: '548 Market St',
   *       postal_code: '94103',
   *       state: 'CA',
   *     },
   *   },
   *   holder_type: 'natural_person',
   * });
   * ```
   */
  create(body: AccountHolderCreateParams, options?: RequestOptions): APIPromise<AccountHolderCreateResponse> {
    return this._client.post('/v1/account_holders', { body, ...options });
  }

  /**
   * Retrieves an account holder by ID.
   *
   * @example
   * ```ts
   * const accountHolder = await client.accountHolders.retrieve(
   *   '68e0a1b2c3d4e5f60718293a',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AccountHolderRetrieveResponse> {
    return this._client.get(path`/v1/account_holders/${id}`, options);
  }

  /**
   * Replaces the beneficiary details of an existing account holder.
   *
   * @example
   * ```ts
   * const accountHolder = await client.accountHolders.update(
   *   '68e0a1b2c3d4e5f60718293a',
   *   {
   *     beneficiary_data: {
   *       country_of_citizenship: 'US',
   *       date_of_birth: '1990-01-15',
   *       identification: { type: 'ssn', value: '123-45-6789' },
   *       legal_name: 'Jordan Rivera',
   *       residential_address: {
   *         city: 'San Francisco',
   *         country_code: 'US',
   *         line_1: '548 Market St',
   *         postal_code: '94103',
   *         state: 'CA',
   *       },
   *     },
   *   },
   * );
   * ```
   */
  update(
    id: string,
    body: AccountHolderUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AccountHolderUpdateResponse> {
    return this._client.post(path`/v1/account_holders/${id}`, { body, ...options });
  }

  /**
   * Lists account holders for the merchant with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const accountHolderListResponse of client.accountHolders.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: AccountHolderListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AccountHolderListResponsesCursorPage, AccountHolderListResponse> {
    return this._client.getAPIList('/v1/account_holders', CursorPage<AccountHolderListResponse>, {
      query,
      ...options,
    });
  }
}

export type AccountHolderListResponsesCursorPage = CursorPage<AccountHolderListResponse>;

export interface AccountHolderCreateResponse {
  /**
   * Unique identifier of the account holder.
   */
  id: string;

  /**
   * Beneficiary details used to create this account holder. Which shape is returned
   * follows `country_of_citizenship`: **US individual** when it is `US`, **Non-US
   * individual** for any other country, **Business** when `holder_type` is
   * `business`.
   */
  beneficiary_data:
    | AccountHolderCreateResponse.V1UsBeneficiaryDataResponse
    | AccountHolderCreateResponse.V1NonUsBeneficiaryDataResponse
    | AccountHolderCreateResponse.V1BusinessBeneficiaryDataResponse;

  /**
   * ISO 8601 UTC timestamp when the account holder was created.
   */
  created_at: string;

  /**
   * Type of the account holder.
   */
  holder_type: 'natural_person' | 'business';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * Current account holder status.
   */
  status: 'pending' | 'active' | 'closed';

  /**
   * Resource type discriminator.
   */
  type: 'account_holder';
}

export namespace AccountHolderCreateResponse {
  export interface V1UsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification:
      | V1UsBeneficiaryDataResponse.V1SsnIdentification
      | V1UsBeneficiaryDataResponse.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1UsBeneficiaryDataResponse {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1NonUsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryDataResponse.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1NonUsBeneficiaryDataResponse {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1BusinessBeneficiaryDataResponse {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      | V1BusinessBeneficiaryDataResponse.V1UsBeneficiaryDataResponse
      | V1BusinessBeneficiaryDataResponse.V1NonUsBeneficiaryDataResponse
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person:
      | V1BusinessBeneficiaryDataResponse.UnionMember0
      | V1BusinessBeneficiaryDataResponse.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as: string | null;

    /**
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    physical_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    registered_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryDataResponse.V1EinIdentification
      | V1BusinessBeneficiaryDataResponse.V1SsnIdentification
      | V1BusinessBeneficiaryDataResponse.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;
  }

  export namespace V1BusinessBeneficiaryDataResponse {
    export interface V1UsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification:
        | V1UsBeneficiaryDataResponse.V1SsnIdentification
        | V1UsBeneficiaryDataResponse.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1UsBeneficiaryDataResponse {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1NonUsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryDataResponse.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1NonUsBeneficiaryDataResponse {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember0.V1UsResidentialAddress | UnionMember0.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember1.V1UsResidentialAddress | UnionMember1.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderRetrieveResponse {
  /**
   * Unique identifier of the account holder.
   */
  id: string;

  /**
   * Beneficiary details used to create this account holder. Which shape is returned
   * follows `country_of_citizenship`: **US individual** when it is `US`, **Non-US
   * individual** for any other country, **Business** when `holder_type` is
   * `business`.
   */
  beneficiary_data:
    | AccountHolderRetrieveResponse.V1UsBeneficiaryDataResponse
    | AccountHolderRetrieveResponse.V1NonUsBeneficiaryDataResponse
    | AccountHolderRetrieveResponse.V1BusinessBeneficiaryDataResponse;

  /**
   * ISO 8601 UTC timestamp when the account holder was created.
   */
  created_at: string;

  /**
   * Type of the account holder.
   */
  holder_type: 'natural_person' | 'business';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * Current account holder status.
   */
  status: 'pending' | 'active' | 'closed';

  /**
   * Resource type discriminator.
   */
  type: 'account_holder';
}

export namespace AccountHolderRetrieveResponse {
  export interface V1UsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification:
      | V1UsBeneficiaryDataResponse.V1SsnIdentification
      | V1UsBeneficiaryDataResponse.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1UsBeneficiaryDataResponse {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1NonUsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryDataResponse.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1NonUsBeneficiaryDataResponse {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1BusinessBeneficiaryDataResponse {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      | V1BusinessBeneficiaryDataResponse.V1UsBeneficiaryDataResponse
      | V1BusinessBeneficiaryDataResponse.V1NonUsBeneficiaryDataResponse
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person:
      | V1BusinessBeneficiaryDataResponse.UnionMember0
      | V1BusinessBeneficiaryDataResponse.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as: string | null;

    /**
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    physical_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    registered_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryDataResponse.V1EinIdentification
      | V1BusinessBeneficiaryDataResponse.V1SsnIdentification
      | V1BusinessBeneficiaryDataResponse.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;
  }

  export namespace V1BusinessBeneficiaryDataResponse {
    export interface V1UsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification:
        | V1UsBeneficiaryDataResponse.V1SsnIdentification
        | V1UsBeneficiaryDataResponse.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1UsBeneficiaryDataResponse {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1NonUsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryDataResponse.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1NonUsBeneficiaryDataResponse {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember0.V1UsResidentialAddress | UnionMember0.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember1.V1UsResidentialAddress | UnionMember1.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderUpdateResponse {
  /**
   * Unique identifier of the account holder.
   */
  id: string;

  /**
   * Beneficiary details used to create this account holder. Which shape is returned
   * follows `country_of_citizenship`: **US individual** when it is `US`, **Non-US
   * individual** for any other country, **Business** when `holder_type` is
   * `business`.
   */
  beneficiary_data:
    | AccountHolderUpdateResponse.V1UsBeneficiaryDataResponse
    | AccountHolderUpdateResponse.V1NonUsBeneficiaryDataResponse
    | AccountHolderUpdateResponse.V1BusinessBeneficiaryDataResponse;

  /**
   * ISO 8601 UTC timestamp when the account holder was created.
   */
  created_at: string;

  /**
   * Type of the account holder.
   */
  holder_type: 'natural_person' | 'business';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * Current account holder status.
   */
  status: 'pending' | 'active' | 'closed';

  /**
   * Resource type discriminator.
   */
  type: 'account_holder';
}

export namespace AccountHolderUpdateResponse {
  export interface V1UsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification:
      | V1UsBeneficiaryDataResponse.V1SsnIdentification
      | V1UsBeneficiaryDataResponse.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1UsBeneficiaryDataResponse {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1NonUsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryDataResponse.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1NonUsBeneficiaryDataResponse {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1BusinessBeneficiaryDataResponse {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      | V1BusinessBeneficiaryDataResponse.V1UsBeneficiaryDataResponse
      | V1BusinessBeneficiaryDataResponse.V1NonUsBeneficiaryDataResponse
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person:
      | V1BusinessBeneficiaryDataResponse.UnionMember0
      | V1BusinessBeneficiaryDataResponse.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as: string | null;

    /**
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    physical_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    registered_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryDataResponse.V1EinIdentification
      | V1BusinessBeneficiaryDataResponse.V1SsnIdentification
      | V1BusinessBeneficiaryDataResponse.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;
  }

  export namespace V1BusinessBeneficiaryDataResponse {
    export interface V1UsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification:
        | V1UsBeneficiaryDataResponse.V1SsnIdentification
        | V1UsBeneficiaryDataResponse.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1UsBeneficiaryDataResponse {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1NonUsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryDataResponse.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1NonUsBeneficiaryDataResponse {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember0.V1UsResidentialAddress | UnionMember0.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember1.V1UsResidentialAddress | UnionMember1.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderListResponse {
  /**
   * Unique identifier of the account holder.
   */
  id: string;

  /**
   * Beneficiary details used to create this account holder. Which shape is returned
   * follows `country_of_citizenship`: **US individual** when it is `US`, **Non-US
   * individual** for any other country, **Business** when `holder_type` is
   * `business`.
   */
  beneficiary_data:
    | AccountHolderListResponse.V1UsBeneficiaryDataResponse
    | AccountHolderListResponse.V1NonUsBeneficiaryDataResponse
    | AccountHolderListResponse.V1BusinessBeneficiaryDataResponse;

  /**
   * ISO 8601 UTC timestamp when the account holder was created.
   */
  created_at: string;

  /**
   * Type of the account holder.
   */
  holder_type: 'natural_person' | 'business';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * Current account holder status.
   */
  status: 'pending' | 'active' | 'closed';

  /**
   * Resource type discriminator.
   */
  type: 'account_holder';
}

export namespace AccountHolderListResponse {
  export interface V1UsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification:
      | V1UsBeneficiaryDataResponse.V1SsnIdentification
      | V1UsBeneficiaryDataResponse.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1UsBeneficiaryDataResponse {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1NonUsBeneficiaryDataResponse {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryDataResponse.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    residential_address:
      | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
      | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
  }

  export namespace V1NonUsBeneficiaryDataResponse {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }

  export interface V1BusinessBeneficiaryDataResponse {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      | V1BusinessBeneficiaryDataResponse.V1UsBeneficiaryDataResponse
      | V1BusinessBeneficiaryDataResponse.V1NonUsBeneficiaryDataResponse
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person:
      | V1BusinessBeneficiaryDataResponse.UnionMember0
      | V1BusinessBeneficiaryDataResponse.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as: string | null;

    /**
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    physical_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country and allows `state` to be null.
     */
    registered_address:
      | V1BusinessBeneficiaryDataResponse.V1UsResidentialAddress
      | V1BusinessBeneficiaryDataResponse.V1NonUsResidentialAddress;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryDataResponse.V1EinIdentification
      | V1BusinessBeneficiaryDataResponse.V1SsnIdentification
      | V1BusinessBeneficiaryDataResponse.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;
  }

  export namespace V1BusinessBeneficiaryDataResponse {
    export interface V1UsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification:
        | V1UsBeneficiaryDataResponse.V1SsnIdentification
        | V1UsBeneficiaryDataResponse.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1UsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1UsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1UsBeneficiaryDataResponse {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1NonUsBeneficiaryDataResponse {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryDataResponse.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address:
        | V1NonUsBeneficiaryDataResponse.V1UsResidentialAddress
        | V1NonUsBeneficiaryDataResponse.V1NonUsResidentialAddress;
    }

    export namespace V1NonUsBeneficiaryDataResponse {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember0.V1UsResidentialAddress | UnionMember0.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country and allows `state` to be null.
       */
      residential_address: UnionMember1.V1UsResidentialAddress | UnionMember1.V1NonUsResidentialAddress;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddress {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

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
         * State, province, or region.
         */
        state: string;
      }

      export interface V1NonUsResidentialAddress {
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
         * Postal or ZIP code. Null when none was given for a country without postal codes:
         * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
         * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
         * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
         */
        postal_code: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state: string | null;
      }
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1UsResidentialAddress {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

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
       * State, province, or region.
       */
      state: string;
    }

    export interface V1NonUsResidentialAddress {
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
       * Postal or ZIP code. Null when none was given for a country without postal codes:
       * AE, AG, AO, AQ, AW, BF, BI, BJ, BO, BQ, BS, BV, BW, BZ, CF, CG, CI, CK, CM, CW,
       * DM, ER, FJ, GA, GD, GM, GQ, HK, JM, KM, KP, LY, ML, MO, MR, QA, RW, SB, SC, SL,
       * SO, SR, SS, ST, SX, SY, TD, TG, TK, TO, TV, UG, UM, VU, YE, ZW.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderCreateParams {
  /**
   * ID of the account program to create the account holder under.
   */
  account_program_id: string;

  /**
   * Personal information of the account holder. The shape you send follows
   * `country_of_citizenship`: use **US individual** when it is `US`, and **Non-US
   * individual** for any other country. Use **Business** when `holder_type` is
   * `business`.
   */
  beneficiary_data:
    | AccountHolderCreateParams.V1UsBeneficiaryData
    | AccountHolderCreateParams.V1NonUsBeneficiaryData
    | AccountHolderCreateParams.V1BusinessBeneficiaryData;

  /**
   * Type of the account holder.
   */
  holder_type: 'natural_person' | 'business';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata?: { [key: string]: string } | null;
}

export namespace AccountHolderCreateParams {
  export interface V1UsBeneficiaryData {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification: V1UsBeneficiaryData.V1SsnIdentification | V1UsBeneficiaryData.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    residential_address:
      | V1UsBeneficiaryData.V1UsResidentialAddressRequest
      | V1UsBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1UsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
  }

  export namespace V1UsBeneficiaryData {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }
  }

  export interface V1NonUsBeneficiaryData {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryData.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    residential_address:
      | V1NonUsBeneficiaryData.V1UsResidentialAddressRequest
      | V1NonUsBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1NonUsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
  }

  export namespace V1NonUsBeneficiaryData {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }
  }

  export interface V1BusinessBeneficiaryData {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      V1BusinessBeneficiaryData.V1UsBeneficiaryData | V1BusinessBeneficiaryData.V1NonUsBeneficiaryData
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person: V1BusinessBeneficiaryData.UnionMember0 | V1BusinessBeneficiaryData.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    physical_address:
      | V1BusinessBeneficiaryData.V1UsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    registered_address:
      | V1BusinessBeneficiaryData.V1UsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryData.V1EinIdentification
      | V1BusinessBeneficiaryData.V1SsnIdentification
      | V1BusinessBeneficiaryData.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;

    /**
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as?: string | null;
  }

  export namespace V1BusinessBeneficiaryData {
    export interface V1UsBeneficiaryData {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: V1UsBeneficiaryData.V1SsnIdentification | V1UsBeneficiaryData.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | V1UsBeneficiaryData.V1UsResidentialAddressRequest
        | V1UsBeneficiaryData.V1NonUsResidentialAddressRequest
        | V1UsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
    }

    export namespace V1UsBeneficiaryData {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface V1NonUsBeneficiaryData {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryData.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | V1NonUsBeneficiaryData.V1UsResidentialAddressRequest
        | V1NonUsBeneficiaryData.V1NonUsResidentialAddressRequest
        | V1NonUsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
    }

    export namespace V1NonUsBeneficiaryData {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | UnionMember0.V1UsResidentialAddressRequest
        | UnionMember0.V1NonUsResidentialAddressRequest
        | UnionMember0.V1NoPostalCodeResidentialAddressRequest;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | UnionMember1.V1UsResidentialAddressRequest
        | UnionMember1.V1NonUsResidentialAddressRequest
        | UnionMember1.V1NoPostalCodeResidentialAddressRequest;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderUpdateParams {
  /**
   * New beneficiary details replacing the current values. The shape must match the
   * existing account holder's `holder_type`: use **Business** for a business holder;
   * otherwise use **US individual** when `country_of_citizenship` is `US`, and
   * **Non-US individual** for any other country.
   */
  beneficiary_data:
    | AccountHolderUpdateParams.V1UsBeneficiaryData
    | AccountHolderUpdateParams.V1NonUsBeneficiaryData
    | AccountHolderUpdateParams.V1BusinessBeneficiaryData;
}

export namespace AccountHolderUpdateParams {
  export interface V1UsBeneficiaryData {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship: 'US';

    /**
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "ssn" (Social Security Number,
     * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
     */
    identification: V1UsBeneficiaryData.V1SsnIdentification | V1UsBeneficiaryData.V1ItinIdentification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    residential_address:
      | V1UsBeneficiaryData.V1UsResidentialAddressRequest
      | V1UsBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1UsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
  }

  export namespace V1UsBeneficiaryData {
    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1ItinIdentification {
      type: 'itin';

      value: string;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }
  }

  export interface V1NonUsBeneficiaryData {
    /**
     * ISO 3166-1 alpha-2 country code of citizenship.
     */
    country_of_citizenship:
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
     * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
     */
    date_of_birth: string;

    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    identification: V1NonUsBeneficiaryData.Identification;

    /**
     * Full legal name of the account holder.
     */
    legal_name: string;

    /**
     * Residential address of the account holder. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    residential_address:
      | V1NonUsBeneficiaryData.V1UsResidentialAddressRequest
      | V1NonUsBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1NonUsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
  }

  export namespace V1NonUsBeneficiaryData {
    /**
     * Government-issued identification with type: "id" (generic government-issued ID).
     */
    export interface Identification {
      type: 'id';

      value: string;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }
  }

  export interface V1BusinessBeneficiaryData {
    /**
     * Beneficial owners of the business. At least one required.
     */
    beneficial_owners: Array<
      V1BusinessBeneficiaryData.V1UsBeneficiaryData | V1BusinessBeneficiaryData.V1NonUsBeneficiaryData
    >;

    /**
     * Individual with primary responsibility for controlling, managing, or directing
     * the business. Follows the same US / non-US split as `beneficiary_data`, based on
     * the control person's own `country_of_citizenship`.
     */
    control_person: V1BusinessBeneficiaryData.UnionMember0 | V1BusinessBeneficiaryData.UnionMember1;

    /**
     * ISO 3166-1 alpha-2 country code where the business is incorporated.
     */
    country_of_incorporation:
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
     * Full legal name of the business.
     */
    legal_business_name: string;

    /**
     * Physical operating address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    physical_address:
      | V1BusinessBeneficiaryData.V1UsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;

    /**
     * Registered legal address of the business. **US address** requires
     * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
     * other country with postal codes, requires `postal_code` and allows `state` to be
     * null. **Address without postal code** accepts a country without postal codes and
     * allows `postal_code` and `state` to be omitted or null.
     */
    registered_address:
      | V1BusinessBeneficiaryData.V1UsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NonUsResidentialAddressRequest
      | V1BusinessBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;

    /**
     * Business registration number: type "ein" (Employer Identification Number, format
     * ##-#######), "ssn" (Social Security Number, format ###-##-####), or "other" (any
     * other registration number, 1-32 characters, non-US businesses only, with a
     * required `description` of what the number is).
     */
    registration_number:
      | V1BusinessBeneficiaryData.V1EinIdentification
      | V1BusinessBeneficiaryData.V1SsnIdentification
      | V1BusinessBeneficiaryData.V1OtherRegistrationNumber;

    /**
     * State or subdivision where the business is incorporated.
     */
    state_of_incorporation: string;

    /**
     * Four-digit year the business was incorporated.
     */
    year_of_incorporation: number;

    /**
     * Trade name the business operates under, if different from the legal name.
     */
    doing_business_as?: string | null;
  }

  export namespace V1BusinessBeneficiaryData {
    export interface V1UsBeneficiaryData {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: V1UsBeneficiaryData.V1SsnIdentification | V1UsBeneficiaryData.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | V1UsBeneficiaryData.V1UsResidentialAddressRequest
        | V1UsBeneficiaryData.V1NonUsResidentialAddressRequest
        | V1UsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
    }

    export namespace V1UsBeneficiaryData {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface V1NonUsBeneficiaryData {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: V1NonUsBeneficiaryData.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | V1NonUsBeneficiaryData.V1UsResidentialAddressRequest
        | V1NonUsBeneficiaryData.V1NonUsResidentialAddressRequest
        | V1NonUsBeneficiaryData.V1NoPostalCodeResidentialAddressRequest;
    }

    export namespace V1NonUsBeneficiaryData {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface UnionMember0 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship: 'US';

      /**
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "ssn" (Social Security Number,
       * format ###-##-####) or "itin" (Individual Taxpayer ID, format 9##-##-####).
       */
      identification: UnionMember0.V1SsnIdentification | UnionMember0.V1ItinIdentification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | UnionMember0.V1UsResidentialAddressRequest
        | UnionMember0.V1NonUsResidentialAddressRequest
        | UnionMember0.V1NoPostalCodeResidentialAddressRequest;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember0 {
      export interface V1SsnIdentification {
        type: 'ssn';

        value: string;
      }

      export interface V1ItinIdentification {
        type: 'itin';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface UnionMember1 {
      /**
       * ISO 3166-1 alpha-2 country code of citizenship.
       */
      country_of_citizenship:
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
       * Date of birth as an ISO 8601 calendar date (YYYY-MM-DD).
       */
      date_of_birth: string;

      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      identification: UnionMember1.Identification;

      /**
       * Full legal name of the account holder.
       */
      legal_name: string;

      /**
       * Residential address of the account holder. **US address** requires
       * `country_code: US` and a two-letter `state`. **Non-US address** accepts any
       * other country with postal codes, requires `postal_code` and allows `state` to be
       * null. **Address without postal code** accepts a country without postal codes and
       * allows `postal_code` and `state` to be omitted or null.
       */
      residential_address:
        | UnionMember1.V1UsResidentialAddressRequest
        | UnionMember1.V1NonUsResidentialAddressRequest
        | UnionMember1.V1NoPostalCodeResidentialAddressRequest;

      /**
       * Role of the control person at the business (e.g., "CEO", "President", "Managing
       * Director").
       */
      title: string;
    }

    export namespace UnionMember1 {
      /**
       * Government-issued identification with type: "id" (generic government-issued ID).
       */
      export interface Identification {
        type: 'id';

        value: string;
      }

      export interface V1UsResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: 'US';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * State, province, or region.
         */
        state: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;
      }

      export interface V1NonUsResidentialAddressRequest {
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
          | 'AI'
          | 'AR'
          | 'AM'
          | 'AU'
          | 'AT'
          | 'AZ'
          | 'BH'
          | 'BD'
          | 'BB'
          | 'BY'
          | 'BE'
          | 'BM'
          | 'BT'
          | 'BA'
          | 'BR'
          | 'IO'
          | 'BN'
          | 'BG'
          | 'KH'
          | 'CA'
          | 'CV'
          | 'KY'
          | 'CL'
          | 'CN'
          | 'CX'
          | 'CC'
          | 'CO'
          | 'CD'
          | 'CR'
          | 'HR'
          | 'CU'
          | 'CY'
          | 'CZ'
          | 'DK'
          | 'DJ'
          | 'DO'
          | 'EC'
          | 'EG'
          | 'SV'
          | 'EE'
          | 'ET'
          | 'FK'
          | 'FO'
          | 'FI'
          | 'FR'
          | 'GF'
          | 'PF'
          | 'TF'
          | 'GE'
          | 'DE'
          | 'GH'
          | 'GI'
          | 'GR'
          | 'GL'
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
          | 'HU'
          | 'IS'
          | 'IN'
          | 'ID'
          | 'IR'
          | 'IQ'
          | 'IE'
          | 'IL'
          | 'IT'
          | 'JP'
          | 'JO'
          | 'KZ'
          | 'KE'
          | 'KI'
          | 'KR'
          | 'KW'
          | 'KG'
          | 'LA'
          | 'LV'
          | 'LB'
          | 'LS'
          | 'LR'
          | 'LI'
          | 'LT'
          | 'LU'
          | 'MG'
          | 'MW'
          | 'MY'
          | 'MV'
          | 'MT'
          | 'MH'
          | 'MQ'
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
          | 'RE'
          | 'RO'
          | 'RU'
          | 'SH'
          | 'KN'
          | 'LC'
          | 'PM'
          | 'VC'
          | 'WS'
          | 'SM'
          | 'SA'
          | 'SN'
          | 'SG'
          | 'SK'
          | 'SI'
          | 'ZA'
          | 'GS'
          | 'ES'
          | 'LK'
          | 'SD'
          | 'SJ'
          | 'SZ'
          | 'SE'
          | 'CH'
          | 'TW'
          | 'TJ'
          | 'TZ'
          | 'TH'
          | 'TL'
          | 'TT'
          | 'TN'
          | 'TR'
          | 'TM'
          | 'TC'
          | 'UA'
          | 'GB'
          | 'UY'
          | 'UZ'
          | 'VE'
          | 'VN'
          | 'VG'
          | 'VI'
          | 'WF'
          | 'EH'
          | 'ZM'
          | 'AX'
          | 'GG'
          | 'IM'
          | 'JE'
          | 'ME'
          | 'BL'
          | 'MF'
          | 'RS'
          | 'XK';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Postal or ZIP code.
         */
        postal_code: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }

      export interface V1NoPostalCodeResidentialAddressRequest {
        /**
         * City or locality.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 code of a country without postal codes.
         */
        country_code:
          | 'AE'
          | 'AG'
          | 'AO'
          | 'AQ'
          | 'AW'
          | 'BF'
          | 'BI'
          | 'BJ'
          | 'BO'
          | 'BQ'
          | 'BS'
          | 'BV'
          | 'BW'
          | 'BZ'
          | 'CF'
          | 'CG'
          | 'CI'
          | 'CK'
          | 'CM'
          | 'CW'
          | 'DM'
          | 'ER'
          | 'FJ'
          | 'GA'
          | 'GD'
          | 'GM'
          | 'GQ'
          | 'HK'
          | 'JM'
          | 'KM'
          | 'KP'
          | 'LY'
          | 'ML'
          | 'MO'
          | 'MR'
          | 'QA'
          | 'RW'
          | 'SB'
          | 'SC'
          | 'SL'
          | 'SO'
          | 'SR'
          | 'SS'
          | 'ST'
          | 'SX'
          | 'SY'
          | 'TD'
          | 'TG'
          | 'TK'
          | 'TO'
          | 'TV'
          | 'UG'
          | 'UM'
          | 'VU'
          | 'YE'
          | 'ZW';

        /**
         * Primary street address.
         */
        line_1: string;

        /**
         * Secondary street address, or null if not recorded.
         */
        line_2?: string | null;

        /**
         * Postal code. May be omitted or null, because the country has no postal codes.
         */
        postal_code?: string | null;

        /**
         * State, province, or region, or null if not recorded.
         */
        state?: string | null;
      }
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1UsResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: 'US';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * State, province, or region.
       */
      state: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;
    }

    export interface V1NonUsResidentialAddressRequest {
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
        | 'AI'
        | 'AR'
        | 'AM'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BM'
        | 'BT'
        | 'BA'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'KH'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'CD'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CY'
        | 'CZ'
        | 'DK'
        | 'DJ'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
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
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IL'
        | 'IT'
        | 'JP'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'MT'
        | 'MH'
        | 'MQ'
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
        | 'RE'
        | 'RO'
        | 'RU'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'SA'
        | 'SN'
        | 'SG'
        | 'SK'
        | 'SI'
        | 'ZA'
        | 'GS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'UA'
        | 'GB'
        | 'UY'
        | 'UZ'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'ZM'
        | 'AX'
        | 'GG'
        | 'IM'
        | 'JE'
        | 'ME'
        | 'BL'
        | 'MF'
        | 'RS'
        | 'XK';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Postal or ZIP code.
       */
      postal_code: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1NoPostalCodeResidentialAddressRequest {
      /**
       * City or locality.
       */
      city: string;

      /**
       * ISO 3166-1 alpha-2 code of a country without postal codes.
       */
      country_code:
        | 'AE'
        | 'AG'
        | 'AO'
        | 'AQ'
        | 'AW'
        | 'BF'
        | 'BI'
        | 'BJ'
        | 'BO'
        | 'BQ'
        | 'BS'
        | 'BV'
        | 'BW'
        | 'BZ'
        | 'CF'
        | 'CG'
        | 'CI'
        | 'CK'
        | 'CM'
        | 'CW'
        | 'DM'
        | 'ER'
        | 'FJ'
        | 'GA'
        | 'GD'
        | 'GM'
        | 'GQ'
        | 'HK'
        | 'JM'
        | 'KM'
        | 'KP'
        | 'LY'
        | 'ML'
        | 'MO'
        | 'MR'
        | 'QA'
        | 'RW'
        | 'SB'
        | 'SC'
        | 'SL'
        | 'SO'
        | 'SR'
        | 'SS'
        | 'ST'
        | 'SX'
        | 'SY'
        | 'TD'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TV'
        | 'UG'
        | 'UM'
        | 'VU'
        | 'YE'
        | 'ZW';

      /**
       * Primary street address.
       */
      line_1: string;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2?: string | null;

      /**
       * Postal code. May be omitted or null, because the country has no postal codes.
       */
      postal_code?: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state?: string | null;
    }

    export interface V1EinIdentification {
      type: 'ein';

      value: string;
    }

    export interface V1SsnIdentification {
      type: 'ssn';

      value: string;
    }

    export interface V1OtherRegistrationNumber {
      /**
       * A short explanation of what this number is and which authority issued it.
       */
      description: string;

      type: 'other';

      /**
       * The registration number, 1-32 characters. Any characters are allowed, but at
       * least one must be a letter or digit.
       */
      value: string;
    }
  }
}

export interface AccountHolderListParams extends CursorPageParams {}

export declare namespace AccountHolders {
  export {
    type AccountHolderCreateResponse as AccountHolderCreateResponse,
    type AccountHolderRetrieveResponse as AccountHolderRetrieveResponse,
    type AccountHolderUpdateResponse as AccountHolderUpdateResponse,
    type AccountHolderListResponse as AccountHolderListResponse,
    type AccountHolderListResponsesCursorPage as AccountHolderListResponsesCursorPage,
    type AccountHolderCreateParams as AccountHolderCreateParams,
    type AccountHolderUpdateParams as AccountHolderUpdateParams,
    type AccountHolderListParams as AccountHolderListParams,
  };
}
