// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Payouts extends APIResource {
  /**
   * Creates a new payout.
   *
   * @example
   * ```ts
   * const payout = await client.payouts.create({
   *   account_id: '550e8400-e29b-41d4-a716-44665544000b',
   *   amount: '100.50',
   *   counterparty_id: '550e8400-e29b-41d4-a716-446655440000',
   *   currency: 'USD',
   * });
   * ```
   */
  create(body: PayoutCreateParams, options?: RequestOptions): APIPromise<PayoutCreateResponse> {
    return this._client.post('/v1/payouts', { body, ...options });
  }

  /**
   * Retrieves a payout by ID.
   *
   * @example
   * ```ts
   * const payout = await client.payouts.retrieve(
   *   '550e8400-e29b-41d4-a716-446655440003',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<PayoutRetrieveResponse> {
    return this._client.get(path`/v1/payouts/${id}`, options);
  }

  /**
   * Lists payouts for the merchant with cursor-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const payoutListResponse of client.payouts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: PayoutListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PayoutListResponsesCursorPage, PayoutListResponse> {
    return this._client.getAPIList('/v1/payouts', CursorPage<PayoutListResponse>, { query, ...options });
  }

  /**
   * Retrieves the proof of payment of a sent or returned SWIFT payout: every ISO
   * 20022 field reported for the payment, the payer and payee accounts, and the
   * SWIFT route. Identifiers of a person, such as dates of birth and national ids,
   * are not returned.
   *
   * @example
   * ```ts
   * const response =
   *   await client.payouts.retrieveProofOfPayment(
   *     '550e8400-e29b-41d4-a716-446655440003',
   *   );
   * ```
   */
  retrieveProofOfPayment(
    id: string,
    options?: RequestOptions,
  ): APIPromise<PayoutRetrieveProofOfPaymentResponse> {
    return this._client.get(path`/v1/payouts/${id}/proof_of_payment`, options);
  }
}

export type PayoutListResponsesCursorPage = CursorPage<PayoutListResponse>;

export interface PayoutCreateResponse {
  /**
   * Unique identifier of the payout.
   */
  id: string;

  /**
   * ID of the account that was debited.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ID of the counterparty that receives the money.
   */
  counterparty_id: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: PayoutCreateResponse.Failure | null;

  /**
   * ISO 8601 UTC timestamp when the payout was initiated.
   */
  initiated_at: string;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ISO 20022 external purpose code. Only supported on fedwire and swift payouts.
   */
  purpose_code:
    | 'BKDF'
    | 'BKFE'
    | 'BKFM'
    | 'BKIP'
    | 'BKPP'
    | 'CBLK'
    | 'CDCB'
    | 'CDCD'
    | 'CDCS'
    | 'CDDP'
    | 'CDOC'
    | 'CDQC'
    | 'ETUP'
    | 'FCOL'
    | 'MTUP'
    | 'ACCT'
    | 'CASH'
    | 'COLL'
    | 'CSDB'
    | 'DEPT'
    | 'INTC'
    | 'INTP'
    | 'LIMA'
    | 'NETT'
    | 'BFWD'
    | 'CCIR'
    | 'CCPC'
    | 'CCPM'
    | 'CCSM'
    | 'CRDS'
    | 'CRPR'
    | 'CRSP'
    | 'CRTL'
    | 'EQPT'
    | 'EQUS'
    | 'EXPT'
    | 'EXTD'
    | 'FIXI'
    | 'FWBC'
    | 'FWCC'
    | 'FWSB'
    | 'FWSC'
    | 'MARG'
    | 'MBSB'
    | 'MBSC'
    | 'MGCC'
    | 'MGSC'
    | 'OCCC'
    | 'OPBC'
    | 'OPCC'
    | 'OPSB'
    | 'OPSC'
    | 'OPTN'
    | 'OTCD'
    | 'REPO'
    | 'RPBC'
    | 'RPCC'
    | 'RPSB'
    | 'RPSC'
    | 'RVPO'
    | 'SBSC'
    | 'SCIE'
    | 'SCIR'
    | 'SCRP'
    | 'SHBC'
    | 'SHCC'
    | 'SHSL'
    | 'SLEB'
    | 'SLOA'
    | 'SWBC'
    | 'SWCC'
    | 'SWPT'
    | 'SWSB'
    | 'SWSC'
    | 'TBAS'
    | 'TBBC'
    | 'TBCC'
    | 'TRCP'
    | 'AGRT'
    | 'AREN'
    | 'BEXP'
    | 'BOCE'
    | 'COMC'
    | 'CPYR'
    | 'GDDS'
    | 'GDSV'
    | 'GSCB'
    | 'LICF'
    | 'MP2B'
    | 'POPE'
    | 'ROYA'
    | 'SCVE'
    | 'SERV'
    | 'SUBS'
    | 'SUPP'
    | 'TRAD'
    | 'CHAR'
    | 'COMT'
    | 'MP2P'
    | 'ECPG'
    | 'ECPR'
    | 'ECPU'
    | 'EPAY'
    | 'CLPR'
    | 'COMP'
    | 'DBTC'
    | 'GOVI'
    | 'HLRP'
    | 'HLST'
    | 'INPC'
    | 'INPR'
    | 'INSC'
    | 'INSU'
    | 'INTE'
    | 'LBRI'
    | 'LIFI'
    | 'LOAN'
    | 'LOAR'
    | 'PENO'
    | 'PPTI'
    | 'RELG'
    | 'RINP'
    | 'TRFD'
    | 'FORW'
    | 'FXNT'
    | 'ADMG'
    | 'ADVA'
    | 'BCDM'
    | 'BCFG'
    | 'BLDM'
    | 'BNET'
    | 'CBFF'
    | 'CBFR'
    | 'CCRD'
    | 'CDBL'
    | 'CFEE'
    | 'CGDD'
    | 'CORT'
    | 'COST'
    | 'CPKC'
    | 'DCRD'
    | 'DSMT'
    | 'DVPM'
    | 'EDUC'
    | 'FACT'
    | 'FAND'
    | 'FCPM'
    | 'FEES'
    | 'GIFT'
    | 'GOVT'
    | 'ICCP'
    | 'IDCP'
    | 'IHRP'
    | 'INSM'
    | 'IVPT'
    | 'MCDM'
    | 'MCFG'
    | 'MSVC'
    | 'NOWS'
    | 'OCDM'
    | 'OCFG'
    | 'OFEE'
    | 'OTHR'
    | 'PADD'
    | 'PTSP'
    | 'RCKE'
    | 'RCPT'
    | 'REBT'
    | 'REFU'
    | 'RENT'
    | 'REOD'
    | 'RIMB'
    | 'RPNT'
    | 'RRBN'
    | 'RRCT'
    | 'RRTP'
    | 'RVPM'
    | 'SLPI'
    | 'SPLT'
    | 'STDY'
    | 'TBAN'
    | 'TBIL'
    | 'TCSC'
    | 'TELI'
    | 'TMPG'
    | 'TPRI'
    | 'TPRP'
    | 'TRNC'
    | 'TRVC'
    | 'WEBI'
    | 'IPAY'
    | 'IPCA'
    | 'IPDO'
    | 'IPEA'
    | 'IPEC'
    | 'IPEW'
    | 'IPPS'
    | 'IPRT'
    | 'IPU2'
    | 'IPUW'
    | 'ANNI'
    | 'CAFI'
    | 'CFDI'
    | 'CMDT'
    | 'DERI'
    | 'DIVD'
    | 'FREX'
    | 'HEDG'
    | 'INVS'
    | 'PRME'
    | 'SAVG'
    | 'SECU'
    | 'SEPI'
    | 'TREA'
    | 'UNIT'
    | 'FNET'
    | 'FUTR'
    | 'ANTS'
    | 'CVCF'
    | 'DMEQ'
    | 'DNTS'
    | 'HLTC'
    | 'HLTI'
    | 'HSPC'
    | 'ICRF'
    | 'LTCF'
    | 'MAFC'
    | 'MARF'
    | 'MDCS'
    | 'VIEW'
    | 'CDEP'
    | 'SWFP'
    | 'SWPP'
    | 'SWRS'
    | 'SWUF'
    | 'ADCS'
    | 'AEMP'
    | 'ALLW'
    | 'ALMY'
    | 'BBSC'
    | 'BECH'
    | 'BENE'
    | 'BONU'
    | 'CCHD'
    | 'COMM'
    | 'CSLP'
    | 'GFRP'
    | 'GVEA'
    | 'GVEB'
    | 'GVEC'
    | 'GVED'
    | 'GWLT'
    | 'HREC'
    | 'PAYR'
    | 'PEFC'
    | 'PENS'
    | 'PRCP'
    | 'RHBS'
    | 'SALA'
    | 'SPSP'
    | 'SSBE'
    | 'LBIN'
    | 'LCOL'
    | 'LFEE'
    | 'LMEQ'
    | 'LMFI'
    | 'LMRK'
    | 'LREB'
    | 'LREV'
    | 'LSFL'
    | 'ESTX'
    | 'FWLV'
    | 'GSTX'
    | 'HSTX'
    | 'INTX'
    | 'NITX'
    | 'PTXP'
    | 'RDTX'
    | 'TAXS'
    | 'VATX'
    | 'WHLD'
    | 'TAXR'
    | 'B112'
    | 'BR12'
    | 'TLRF'
    | 'TLRR'
    | 'AIRB'
    | 'BUSB'
    | 'FERB'
    | 'RLWY'
    | 'TRPT'
    | 'CBTV'
    | 'ELEC'
    | 'ENRG'
    | 'GASB'
    | 'NWCH'
    | 'NWCM'
    | 'OTLC'
    | 'PHON'
    | 'UBIL'
    | 'WTER'
    | 'BOND'
    | 'CABD'
    | 'CAEQ'
    | 'CBCR'
    | 'DBCR'
    | 'DICL'
    | 'EQTS'
    | 'FLCR'
    | 'EFTC'
    | 'EFTD'
    | 'MOMA'
    | 'RAPI'
    | 'GAMB'
    | 'LOTT'
    | 'AMEX'
    | 'SASW'
    | 'AUCO'
    | 'PCOM'
    | 'PDEP'
    | 'PLDS'
    | 'PLRF'
    | 'GAFA'
    | 'GAHO'
    | 'CPEN'
    | 'DEPD'
    | 'RETL'
    | 'DEBT'
    | null;

  /**
   * Payment scheme or blockchain used for the payout, or null when unknown.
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
   * ISO 8601 UTC timestamp when the payout was sent.
   */
  sent_at: string | null;

  /**
   * Current status of the payout.
   */
  status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  tracking_reference: PayoutCreateResponse.TrackingReference | null;

  /**
   * Transaction hash for crypto payouts, or null when not known. Only blockchain
   * rails support this field.
   */
  tx_hash: string | null;

  /**
   * Resource type discriminator.
   */
  type: 'payout';

  /**
   * Unstructured remittance information attached to the transfer. Not all rails
   * support this field.
   */
  unstructured_remittance_information: string | null;
}

export namespace PayoutCreateResponse {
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
     * Whether the payout can be retried.
     */
    retry: boolean;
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

export interface PayoutRetrieveResponse {
  /**
   * Unique identifier of the payout.
   */
  id: string;

  /**
   * ID of the account that was debited.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ID of the counterparty that receives the money.
   */
  counterparty_id: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: PayoutRetrieveResponse.Failure | null;

  /**
   * ISO 8601 UTC timestamp when the payout was initiated.
   */
  initiated_at: string;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ISO 20022 external purpose code. Only supported on fedwire and swift payouts.
   */
  purpose_code:
    | 'BKDF'
    | 'BKFE'
    | 'BKFM'
    | 'BKIP'
    | 'BKPP'
    | 'CBLK'
    | 'CDCB'
    | 'CDCD'
    | 'CDCS'
    | 'CDDP'
    | 'CDOC'
    | 'CDQC'
    | 'ETUP'
    | 'FCOL'
    | 'MTUP'
    | 'ACCT'
    | 'CASH'
    | 'COLL'
    | 'CSDB'
    | 'DEPT'
    | 'INTC'
    | 'INTP'
    | 'LIMA'
    | 'NETT'
    | 'BFWD'
    | 'CCIR'
    | 'CCPC'
    | 'CCPM'
    | 'CCSM'
    | 'CRDS'
    | 'CRPR'
    | 'CRSP'
    | 'CRTL'
    | 'EQPT'
    | 'EQUS'
    | 'EXPT'
    | 'EXTD'
    | 'FIXI'
    | 'FWBC'
    | 'FWCC'
    | 'FWSB'
    | 'FWSC'
    | 'MARG'
    | 'MBSB'
    | 'MBSC'
    | 'MGCC'
    | 'MGSC'
    | 'OCCC'
    | 'OPBC'
    | 'OPCC'
    | 'OPSB'
    | 'OPSC'
    | 'OPTN'
    | 'OTCD'
    | 'REPO'
    | 'RPBC'
    | 'RPCC'
    | 'RPSB'
    | 'RPSC'
    | 'RVPO'
    | 'SBSC'
    | 'SCIE'
    | 'SCIR'
    | 'SCRP'
    | 'SHBC'
    | 'SHCC'
    | 'SHSL'
    | 'SLEB'
    | 'SLOA'
    | 'SWBC'
    | 'SWCC'
    | 'SWPT'
    | 'SWSB'
    | 'SWSC'
    | 'TBAS'
    | 'TBBC'
    | 'TBCC'
    | 'TRCP'
    | 'AGRT'
    | 'AREN'
    | 'BEXP'
    | 'BOCE'
    | 'COMC'
    | 'CPYR'
    | 'GDDS'
    | 'GDSV'
    | 'GSCB'
    | 'LICF'
    | 'MP2B'
    | 'POPE'
    | 'ROYA'
    | 'SCVE'
    | 'SERV'
    | 'SUBS'
    | 'SUPP'
    | 'TRAD'
    | 'CHAR'
    | 'COMT'
    | 'MP2P'
    | 'ECPG'
    | 'ECPR'
    | 'ECPU'
    | 'EPAY'
    | 'CLPR'
    | 'COMP'
    | 'DBTC'
    | 'GOVI'
    | 'HLRP'
    | 'HLST'
    | 'INPC'
    | 'INPR'
    | 'INSC'
    | 'INSU'
    | 'INTE'
    | 'LBRI'
    | 'LIFI'
    | 'LOAN'
    | 'LOAR'
    | 'PENO'
    | 'PPTI'
    | 'RELG'
    | 'RINP'
    | 'TRFD'
    | 'FORW'
    | 'FXNT'
    | 'ADMG'
    | 'ADVA'
    | 'BCDM'
    | 'BCFG'
    | 'BLDM'
    | 'BNET'
    | 'CBFF'
    | 'CBFR'
    | 'CCRD'
    | 'CDBL'
    | 'CFEE'
    | 'CGDD'
    | 'CORT'
    | 'COST'
    | 'CPKC'
    | 'DCRD'
    | 'DSMT'
    | 'DVPM'
    | 'EDUC'
    | 'FACT'
    | 'FAND'
    | 'FCPM'
    | 'FEES'
    | 'GIFT'
    | 'GOVT'
    | 'ICCP'
    | 'IDCP'
    | 'IHRP'
    | 'INSM'
    | 'IVPT'
    | 'MCDM'
    | 'MCFG'
    | 'MSVC'
    | 'NOWS'
    | 'OCDM'
    | 'OCFG'
    | 'OFEE'
    | 'OTHR'
    | 'PADD'
    | 'PTSP'
    | 'RCKE'
    | 'RCPT'
    | 'REBT'
    | 'REFU'
    | 'RENT'
    | 'REOD'
    | 'RIMB'
    | 'RPNT'
    | 'RRBN'
    | 'RRCT'
    | 'RRTP'
    | 'RVPM'
    | 'SLPI'
    | 'SPLT'
    | 'STDY'
    | 'TBAN'
    | 'TBIL'
    | 'TCSC'
    | 'TELI'
    | 'TMPG'
    | 'TPRI'
    | 'TPRP'
    | 'TRNC'
    | 'TRVC'
    | 'WEBI'
    | 'IPAY'
    | 'IPCA'
    | 'IPDO'
    | 'IPEA'
    | 'IPEC'
    | 'IPEW'
    | 'IPPS'
    | 'IPRT'
    | 'IPU2'
    | 'IPUW'
    | 'ANNI'
    | 'CAFI'
    | 'CFDI'
    | 'CMDT'
    | 'DERI'
    | 'DIVD'
    | 'FREX'
    | 'HEDG'
    | 'INVS'
    | 'PRME'
    | 'SAVG'
    | 'SECU'
    | 'SEPI'
    | 'TREA'
    | 'UNIT'
    | 'FNET'
    | 'FUTR'
    | 'ANTS'
    | 'CVCF'
    | 'DMEQ'
    | 'DNTS'
    | 'HLTC'
    | 'HLTI'
    | 'HSPC'
    | 'ICRF'
    | 'LTCF'
    | 'MAFC'
    | 'MARF'
    | 'MDCS'
    | 'VIEW'
    | 'CDEP'
    | 'SWFP'
    | 'SWPP'
    | 'SWRS'
    | 'SWUF'
    | 'ADCS'
    | 'AEMP'
    | 'ALLW'
    | 'ALMY'
    | 'BBSC'
    | 'BECH'
    | 'BENE'
    | 'BONU'
    | 'CCHD'
    | 'COMM'
    | 'CSLP'
    | 'GFRP'
    | 'GVEA'
    | 'GVEB'
    | 'GVEC'
    | 'GVED'
    | 'GWLT'
    | 'HREC'
    | 'PAYR'
    | 'PEFC'
    | 'PENS'
    | 'PRCP'
    | 'RHBS'
    | 'SALA'
    | 'SPSP'
    | 'SSBE'
    | 'LBIN'
    | 'LCOL'
    | 'LFEE'
    | 'LMEQ'
    | 'LMFI'
    | 'LMRK'
    | 'LREB'
    | 'LREV'
    | 'LSFL'
    | 'ESTX'
    | 'FWLV'
    | 'GSTX'
    | 'HSTX'
    | 'INTX'
    | 'NITX'
    | 'PTXP'
    | 'RDTX'
    | 'TAXS'
    | 'VATX'
    | 'WHLD'
    | 'TAXR'
    | 'B112'
    | 'BR12'
    | 'TLRF'
    | 'TLRR'
    | 'AIRB'
    | 'BUSB'
    | 'FERB'
    | 'RLWY'
    | 'TRPT'
    | 'CBTV'
    | 'ELEC'
    | 'ENRG'
    | 'GASB'
    | 'NWCH'
    | 'NWCM'
    | 'OTLC'
    | 'PHON'
    | 'UBIL'
    | 'WTER'
    | 'BOND'
    | 'CABD'
    | 'CAEQ'
    | 'CBCR'
    | 'DBCR'
    | 'DICL'
    | 'EQTS'
    | 'FLCR'
    | 'EFTC'
    | 'EFTD'
    | 'MOMA'
    | 'RAPI'
    | 'GAMB'
    | 'LOTT'
    | 'AMEX'
    | 'SASW'
    | 'AUCO'
    | 'PCOM'
    | 'PDEP'
    | 'PLDS'
    | 'PLRF'
    | 'GAFA'
    | 'GAHO'
    | 'CPEN'
    | 'DEPD'
    | 'RETL'
    | 'DEBT'
    | null;

  /**
   * Payment scheme or blockchain used for the payout, or null when unknown.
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
   * ISO 8601 UTC timestamp when the payout was sent.
   */
  sent_at: string | null;

  /**
   * Current status of the payout.
   */
  status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  tracking_reference: PayoutRetrieveResponse.TrackingReference | null;

  /**
   * Transaction hash for crypto payouts, or null when not known. Only blockchain
   * rails support this field.
   */
  tx_hash: string | null;

  /**
   * Resource type discriminator.
   */
  type: 'payout';

  /**
   * Unstructured remittance information attached to the transfer. Not all rails
   * support this field.
   */
  unstructured_remittance_information: string | null;
}

export namespace PayoutRetrieveResponse {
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
     * Whether the payout can be retried.
     */
    retry: boolean;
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

export interface PayoutListResponse {
  /**
   * Unique identifier of the payout.
   */
  id: string;

  /**
   * ID of the account that was debited.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ID of the counterparty that receives the money.
   */
  counterparty_id: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Failure details when status is failed, otherwise null.
   */
  failure: PayoutListResponse.Failure | null;

  /**
   * ISO 8601 UTC timestamp when the payout was initiated.
   */
  initiated_at: string;

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata: { [key: string]: string };

  /**
   * ISO 20022 external purpose code. Only supported on fedwire and swift payouts.
   */
  purpose_code:
    | 'BKDF'
    | 'BKFE'
    | 'BKFM'
    | 'BKIP'
    | 'BKPP'
    | 'CBLK'
    | 'CDCB'
    | 'CDCD'
    | 'CDCS'
    | 'CDDP'
    | 'CDOC'
    | 'CDQC'
    | 'ETUP'
    | 'FCOL'
    | 'MTUP'
    | 'ACCT'
    | 'CASH'
    | 'COLL'
    | 'CSDB'
    | 'DEPT'
    | 'INTC'
    | 'INTP'
    | 'LIMA'
    | 'NETT'
    | 'BFWD'
    | 'CCIR'
    | 'CCPC'
    | 'CCPM'
    | 'CCSM'
    | 'CRDS'
    | 'CRPR'
    | 'CRSP'
    | 'CRTL'
    | 'EQPT'
    | 'EQUS'
    | 'EXPT'
    | 'EXTD'
    | 'FIXI'
    | 'FWBC'
    | 'FWCC'
    | 'FWSB'
    | 'FWSC'
    | 'MARG'
    | 'MBSB'
    | 'MBSC'
    | 'MGCC'
    | 'MGSC'
    | 'OCCC'
    | 'OPBC'
    | 'OPCC'
    | 'OPSB'
    | 'OPSC'
    | 'OPTN'
    | 'OTCD'
    | 'REPO'
    | 'RPBC'
    | 'RPCC'
    | 'RPSB'
    | 'RPSC'
    | 'RVPO'
    | 'SBSC'
    | 'SCIE'
    | 'SCIR'
    | 'SCRP'
    | 'SHBC'
    | 'SHCC'
    | 'SHSL'
    | 'SLEB'
    | 'SLOA'
    | 'SWBC'
    | 'SWCC'
    | 'SWPT'
    | 'SWSB'
    | 'SWSC'
    | 'TBAS'
    | 'TBBC'
    | 'TBCC'
    | 'TRCP'
    | 'AGRT'
    | 'AREN'
    | 'BEXP'
    | 'BOCE'
    | 'COMC'
    | 'CPYR'
    | 'GDDS'
    | 'GDSV'
    | 'GSCB'
    | 'LICF'
    | 'MP2B'
    | 'POPE'
    | 'ROYA'
    | 'SCVE'
    | 'SERV'
    | 'SUBS'
    | 'SUPP'
    | 'TRAD'
    | 'CHAR'
    | 'COMT'
    | 'MP2P'
    | 'ECPG'
    | 'ECPR'
    | 'ECPU'
    | 'EPAY'
    | 'CLPR'
    | 'COMP'
    | 'DBTC'
    | 'GOVI'
    | 'HLRP'
    | 'HLST'
    | 'INPC'
    | 'INPR'
    | 'INSC'
    | 'INSU'
    | 'INTE'
    | 'LBRI'
    | 'LIFI'
    | 'LOAN'
    | 'LOAR'
    | 'PENO'
    | 'PPTI'
    | 'RELG'
    | 'RINP'
    | 'TRFD'
    | 'FORW'
    | 'FXNT'
    | 'ADMG'
    | 'ADVA'
    | 'BCDM'
    | 'BCFG'
    | 'BLDM'
    | 'BNET'
    | 'CBFF'
    | 'CBFR'
    | 'CCRD'
    | 'CDBL'
    | 'CFEE'
    | 'CGDD'
    | 'CORT'
    | 'COST'
    | 'CPKC'
    | 'DCRD'
    | 'DSMT'
    | 'DVPM'
    | 'EDUC'
    | 'FACT'
    | 'FAND'
    | 'FCPM'
    | 'FEES'
    | 'GIFT'
    | 'GOVT'
    | 'ICCP'
    | 'IDCP'
    | 'IHRP'
    | 'INSM'
    | 'IVPT'
    | 'MCDM'
    | 'MCFG'
    | 'MSVC'
    | 'NOWS'
    | 'OCDM'
    | 'OCFG'
    | 'OFEE'
    | 'OTHR'
    | 'PADD'
    | 'PTSP'
    | 'RCKE'
    | 'RCPT'
    | 'REBT'
    | 'REFU'
    | 'RENT'
    | 'REOD'
    | 'RIMB'
    | 'RPNT'
    | 'RRBN'
    | 'RRCT'
    | 'RRTP'
    | 'RVPM'
    | 'SLPI'
    | 'SPLT'
    | 'STDY'
    | 'TBAN'
    | 'TBIL'
    | 'TCSC'
    | 'TELI'
    | 'TMPG'
    | 'TPRI'
    | 'TPRP'
    | 'TRNC'
    | 'TRVC'
    | 'WEBI'
    | 'IPAY'
    | 'IPCA'
    | 'IPDO'
    | 'IPEA'
    | 'IPEC'
    | 'IPEW'
    | 'IPPS'
    | 'IPRT'
    | 'IPU2'
    | 'IPUW'
    | 'ANNI'
    | 'CAFI'
    | 'CFDI'
    | 'CMDT'
    | 'DERI'
    | 'DIVD'
    | 'FREX'
    | 'HEDG'
    | 'INVS'
    | 'PRME'
    | 'SAVG'
    | 'SECU'
    | 'SEPI'
    | 'TREA'
    | 'UNIT'
    | 'FNET'
    | 'FUTR'
    | 'ANTS'
    | 'CVCF'
    | 'DMEQ'
    | 'DNTS'
    | 'HLTC'
    | 'HLTI'
    | 'HSPC'
    | 'ICRF'
    | 'LTCF'
    | 'MAFC'
    | 'MARF'
    | 'MDCS'
    | 'VIEW'
    | 'CDEP'
    | 'SWFP'
    | 'SWPP'
    | 'SWRS'
    | 'SWUF'
    | 'ADCS'
    | 'AEMP'
    | 'ALLW'
    | 'ALMY'
    | 'BBSC'
    | 'BECH'
    | 'BENE'
    | 'BONU'
    | 'CCHD'
    | 'COMM'
    | 'CSLP'
    | 'GFRP'
    | 'GVEA'
    | 'GVEB'
    | 'GVEC'
    | 'GVED'
    | 'GWLT'
    | 'HREC'
    | 'PAYR'
    | 'PEFC'
    | 'PENS'
    | 'PRCP'
    | 'RHBS'
    | 'SALA'
    | 'SPSP'
    | 'SSBE'
    | 'LBIN'
    | 'LCOL'
    | 'LFEE'
    | 'LMEQ'
    | 'LMFI'
    | 'LMRK'
    | 'LREB'
    | 'LREV'
    | 'LSFL'
    | 'ESTX'
    | 'FWLV'
    | 'GSTX'
    | 'HSTX'
    | 'INTX'
    | 'NITX'
    | 'PTXP'
    | 'RDTX'
    | 'TAXS'
    | 'VATX'
    | 'WHLD'
    | 'TAXR'
    | 'B112'
    | 'BR12'
    | 'TLRF'
    | 'TLRR'
    | 'AIRB'
    | 'BUSB'
    | 'FERB'
    | 'RLWY'
    | 'TRPT'
    | 'CBTV'
    | 'ELEC'
    | 'ENRG'
    | 'GASB'
    | 'NWCH'
    | 'NWCM'
    | 'OTLC'
    | 'PHON'
    | 'UBIL'
    | 'WTER'
    | 'BOND'
    | 'CABD'
    | 'CAEQ'
    | 'CBCR'
    | 'DBCR'
    | 'DICL'
    | 'EQTS'
    | 'FLCR'
    | 'EFTC'
    | 'EFTD'
    | 'MOMA'
    | 'RAPI'
    | 'GAMB'
    | 'LOTT'
    | 'AMEX'
    | 'SASW'
    | 'AUCO'
    | 'PCOM'
    | 'PDEP'
    | 'PLDS'
    | 'PLRF'
    | 'GAFA'
    | 'GAHO'
    | 'CPEN'
    | 'DEPD'
    | 'RETL'
    | 'DEBT'
    | null;

  /**
   * Payment scheme or blockchain used for the payout, or null when unknown.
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
   * ISO 8601 UTC timestamp when the payout was sent.
   */
  sent_at: string | null;

  /**
   * Current status of the payout.
   */
  status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

  /**
   * Rail network tracking identifier with its type: UETR for SWIFT, IMAD for
   * Fedwire, or the 15-digit trace number for ACH. Null when unavailable.
   */
  tracking_reference: PayoutListResponse.TrackingReference | null;

  /**
   * Transaction hash for crypto payouts, or null when not known. Only blockchain
   * rails support this field.
   */
  tx_hash: string | null;

  /**
   * Resource type discriminator.
   */
  type: 'payout';

  /**
   * Unstructured remittance information attached to the transfer. Not all rails
   * support this field.
   */
  unstructured_remittance_information: string | null;
}

export namespace PayoutListResponse {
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
     * Whether the payout can be retried.
     */
    retry: boolean;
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

export interface PayoutRetrieveProofOfPaymentResponse {
  /**
   * The banks that took part in the payment, or null if none were reported.
   */
  agents: PayoutRetrieveProofOfPaymentResponse.Agents | null;

  /**
   * Amount debited, as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * Reference shown on the bank statements, or null if none was set.
   */
  bank_statement_reference: string | null;

  /**
   * ISO 4217 currency of the amount.
   */
  currency: string;

  /**
   * A party to the payment, such as the payer or the payee.
   */
  initiating_party: PayoutRetrieveProofOfPaymentResponse.InitiatingParty | null;

  /**
   * A party to the payment, such as the payer or the payee.
   */
  payee: PayoutRetrieveProofOfPaymentResponse.Payee | null;

  /**
   * The account the payment was sent to.
   */
  payee_account: PayoutRetrieveProofOfPaymentResponse.PayeeAccount;

  /**
   * A party to the payment, such as the payer or the payee.
   */
  payer: PayoutRetrieveProofOfPaymentResponse.Payer | null;

  /**
   * The account the payment was sent from.
   */
  payer_account: PayoutRetrieveProofOfPaymentResponse.PayerAccount;

  /**
   * Kind of payment and how it is processed, or null if not reported.
   */
  payment_type: PayoutRetrieveProofOfPaymentResponse.PaymentType | null;

  /**
   * ID of the payout this proof belongs to.
   */
  payout_id: string;

  /**
   * References that identify the payment, or null if none were reported.
   */
  references: PayoutRetrieveProofOfPaymentResponse.References | null;

  /**
   * Information the payment carries for the payee, or null if none was reported.
   */
  remittance: PayoutRetrieveProofOfPaymentResponse.Remittance | null;

  /**
   * The SWIFT route Augustus chose for the payment, or null if the payout was not
   * routed.
   */
  route: PayoutRetrieveProofOfPaymentResponse.Route | null;

  /**
   * Time the payout was sent, in ISO 8601 UTC. Null if not recorded.
   */
  sent_at: string | null;

  /**
   * Amounts, dates and charges of the settlement, or null if not reported.
   */
  settlement: PayoutRetrieveProofOfPaymentResponse.Settlement | null;

  /**
   * Status of the payout: sent, or returned after it was sent.
   */
  status: 'sent' | 'returned';

  /**
   * Resource type discriminator.
   */
  type: 'proof_of_payment';

  /**
   * A party to the payment, such as the payer or the payee.
   */
  ultimate_payee: PayoutRetrieveProofOfPaymentResponse.UltimatePayee | null;

  /**
   * A party to the payment, such as the payer or the payee.
   */
  ultimate_payer: PayoutRetrieveProofOfPaymentResponse.UltimatePayer | null;
}

export namespace PayoutRetrieveProofOfPaymentResponse {
  /**
   * The banks that took part in the payment, or null if none were reported.
   */
  export interface Agents {
    /**
     * A bank that took part in the payment.
     */
    instructed_agent: Agents.InstructedAgent | null;

    /**
     * A bank that took part in the payment.
     */
    instructed_reimbursement_agent: Agents.InstructedReimbursementAgent | null;

    /**
     * A bank that took part in the payment.
     */
    instructing_agent: Agents.InstructingAgent | null;

    /**
     * A bank that took part in the payment.
     */
    instructing_reimbursement_agent: Agents.InstructingReimbursementAgent | null;

    /**
     * Intermediary banks between the payer and the payee banks, in order.
     */
    intermediaries: Array<Agents.Intermediary>;

    /**
     * A bank that took part in the payment.
     */
    payee_agent: Agents.PayeeAgent | null;

    /**
     * A bank that took part in the payment.
     */
    payer_agent: Agents.PayerAgent | null;

    /**
     * Banks that instructed the payment before the instructing bank, in order.
     */
    previous_instructing_agents: Array<Agents.PreviousInstructingAgent>;

    /**
     * A bank that took part in the payment.
     */
    third_reimbursement_agent: Agents.ThirdReimbursementAgent | null;
  }

  export namespace Agents {
    /**
     * A bank that took part in the payment.
     */
    export interface InstructedAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: InstructedAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: InstructedAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: InstructedAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: InstructedAgent.PostalAddress | null;
    }

    export namespace InstructedAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface InstructedReimbursementAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: InstructedReimbursementAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: InstructedReimbursementAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: InstructedReimbursementAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: InstructedReimbursementAgent.PostalAddress | null;
    }

    export namespace InstructedReimbursementAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface InstructingAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: InstructingAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: InstructingAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: InstructingAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: InstructingAgent.PostalAddress | null;
    }

    export namespace InstructingAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface InstructingReimbursementAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: InstructingReimbursementAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: InstructingReimbursementAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: InstructingReimbursementAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: InstructingReimbursementAgent.PostalAddress | null;
    }

    export namespace InstructingReimbursementAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface Intermediary {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: Intermediary.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: Intermediary.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: Intermediary.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: Intermediary.PostalAddress | null;
    }

    export namespace Intermediary {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface PayeeAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: PayeeAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: PayeeAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: PayeeAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: PayeeAgent.PostalAddress | null;
    }

    export namespace PayeeAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface PayerAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: PayerAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: PayerAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: PayerAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: PayerAgent.PostalAddress | null;
    }

    export namespace PayerAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface PreviousInstructingAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: PreviousInstructingAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: PreviousInstructingAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: PreviousInstructingAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: PreviousInstructingAgent.PostalAddress | null;
    }

    export namespace PreviousInstructingAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A bank that took part in the payment.
     */
    export interface ThirdReimbursementAgent {
      /**
       * BIC of the bank.
       */
      bic: string | null;

      /**
       * Branch of the bank, or null if not reported.
       */
      branch: ThirdReimbursementAgent.Branch | null;

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      clearing_member: ThirdReimbursementAgent.ClearingMember | null;

      /**
       * Legal Entity Identifier of the bank.
       */
      lei: string | null;

      /**
       * Name of the bank.
       */
      name: string | null;

      /**
       * An identifier under a named scheme.
       */
      other: ThirdReimbursementAgent.Other | null;

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      postal_address: ThirdReimbursementAgent.PostalAddress | null;
    }

    export namespace ThirdReimbursementAgent {
      /**
       * Branch of the bank, or null if not reported.
       */
      export interface Branch {
        /**
         * Identifier of the branch.
         */
        id: string | null;

        /**
         * Legal Entity Identifier of the branch.
         */
        lei: string | null;

        /**
         * Name of the branch.
         */
        name: string | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Branch.PostalAddress | null;
      }

      export namespace Branch {
        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Membership of the bank in a clearing system, or null if not reported.
       */
      export interface ClearingMember {
        /**
         * Member id of the bank in the clearing system, such as an ABA routing number.
         */
        member_id: string;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        system: ClearingMember.System | null;
      }

      export namespace ClearingMember {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface System {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }

      /**
       * A postal address as reported in the payment. Fields not reported are null, and
       * additional_lines is empty.
       */
      export interface PostalAddress {
        /**
         * Further unstructured address lines.
         */
        additional_lines: Array<string>;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        address_type: PostalAddress.AddressType | null;

        /**
         * Name of the building, when it has one.
         */
        building_name: string | null;

        /**
         * Number that identifies the building on its street.
         */
        building_number: string | null;

        /**
         * Care-of recipient.
         */
        care_of: string | null;

        /**
         * City or locality.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code: string | null;

        /**
         * Department within the organisation.
         */
        department: string | null;

        /**
         * Subdivision of the country, such as a county or district, below the state.
         */
        district_name: string | null;

        /**
         * Floor or storey within the building.
         */
        floor: string | null;

        /**
         * Primary street address line.
         */
        line_1: string | null;

        /**
         * Secondary street address line.
         */
        line_2: string | null;

        /**
         * Post office box.
         */
        post_box: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code: string | null;

        /**
         * Room within the building or unit.
         */
        room: string | null;

        /**
         * State, province, or region.
         */
        state: string | null;

        /**
         * Name of the street or thoroughfare, without the building number.
         */
        street_name: string | null;

        /**
         * Sub-department within the department.
         */
        sub_department: string | null;

        /**
         * Location within the town.
         */
        town_location_name: string | null;

        /**
         * Suite, apartment or unit within the building.
         */
        unit_number: string | null;
      }

      export namespace PostalAddress {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface AddressType {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }
  }

  /**
   * A party to the payment, such as the payer or the payee.
   */
  export interface InitiatingParty {
    /**
     * ISO 3166-1 alpha-2 country of residence of the party.
     */
    country_of_residence: string | null;

    /**
     * Name of the party.
     */
    name: string | null;

    /**
     * Identifiers of an organisation.
     */
    organisation_identification: InitiatingParty.OrganisationIdentification | null;

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    postal_address: InitiatingParty.PostalAddress | null;
  }

  export namespace InitiatingParty {
    /**
     * Identifiers of an organisation.
     */
    export interface OrganisationIdentification {
      /**
       * BIC that identifies the organisation.
       */
      any_bic: string | null;

      /**
       * Legal Entity Identifier of the organisation.
       */
      lei: string | null;

      /**
       * Other identifiers of the organisation, such as a registration number.
       */
      other: Array<OrganisationIdentification.Other>;
    }

    export namespace OrganisationIdentification {
      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    export interface PostalAddress {
      /**
       * Further unstructured address lines.
       */
      additional_lines: Array<string>;

      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      address_type: PostalAddress.AddressType | null;

      /**
       * Name of the building, when it has one.
       */
      building_name: string | null;

      /**
       * Number that identifies the building on its street.
       */
      building_number: string | null;

      /**
       * Care-of recipient.
       */
      care_of: string | null;

      /**
       * City or locality.
       */
      city: string | null;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: string | null;

      /**
       * Department within the organisation.
       */
      department: string | null;

      /**
       * Subdivision of the country, such as a county or district, below the state.
       */
      district_name: string | null;

      /**
       * Floor or storey within the building.
       */
      floor: string | null;

      /**
       * Primary street address line.
       */
      line_1: string | null;

      /**
       * Secondary street address line.
       */
      line_2: string | null;

      /**
       * Post office box.
       */
      post_box: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string | null;

      /**
       * Room within the building or unit.
       */
      room: string | null;

      /**
       * State, province, or region.
       */
      state: string | null;

      /**
       * Name of the street or thoroughfare, without the building number.
       */
      street_name: string | null;

      /**
       * Sub-department within the department.
       */
      sub_department: string | null;

      /**
       * Location within the town.
       */
      town_location_name: string | null;

      /**
       * Suite, apartment or unit within the building.
       */
      unit_number: string | null;
    }

    export namespace PostalAddress {
      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      export interface AddressType {
        /**
         * ISO 20022 external code, or null when the value is proprietary.
         */
        code: string | null;

        /**
         * Proprietary value, or null when an ISO code is set.
         */
        proprietary: string | null;
      }
    }
  }

  /**
   * A party to the payment, such as the payer or the payee.
   */
  export interface Payee {
    /**
     * ISO 3166-1 alpha-2 country of residence of the party.
     */
    country_of_residence: string | null;

    /**
     * Name of the party.
     */
    name: string | null;

    /**
     * Identifiers of an organisation.
     */
    organisation_identification: Payee.OrganisationIdentification | null;

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    postal_address: Payee.PostalAddress | null;
  }

  export namespace Payee {
    /**
     * Identifiers of an organisation.
     */
    export interface OrganisationIdentification {
      /**
       * BIC that identifies the organisation.
       */
      any_bic: string | null;

      /**
       * Legal Entity Identifier of the organisation.
       */
      lei: string | null;

      /**
       * Other identifiers of the organisation, such as a registration number.
       */
      other: Array<OrganisationIdentification.Other>;
    }

    export namespace OrganisationIdentification {
      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    export interface PostalAddress {
      /**
       * Further unstructured address lines.
       */
      additional_lines: Array<string>;

      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      address_type: PostalAddress.AddressType | null;

      /**
       * Name of the building, when it has one.
       */
      building_name: string | null;

      /**
       * Number that identifies the building on its street.
       */
      building_number: string | null;

      /**
       * Care-of recipient.
       */
      care_of: string | null;

      /**
       * City or locality.
       */
      city: string | null;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: string | null;

      /**
       * Department within the organisation.
       */
      department: string | null;

      /**
       * Subdivision of the country, such as a county or district, below the state.
       */
      district_name: string | null;

      /**
       * Floor or storey within the building.
       */
      floor: string | null;

      /**
       * Primary street address line.
       */
      line_1: string | null;

      /**
       * Secondary street address line.
       */
      line_2: string | null;

      /**
       * Post office box.
       */
      post_box: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string | null;

      /**
       * Room within the building or unit.
       */
      room: string | null;

      /**
       * State, province, or region.
       */
      state: string | null;

      /**
       * Name of the street or thoroughfare, without the building number.
       */
      street_name: string | null;

      /**
       * Sub-department within the department.
       */
      sub_department: string | null;

      /**
       * Location within the town.
       */
      town_location_name: string | null;

      /**
       * Suite, apartment or unit within the building.
       */
      unit_number: string | null;
    }

    export namespace PostalAddress {
      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      export interface AddressType {
        /**
         * ISO 20022 external code, or null when the value is proprietary.
         */
        code: string | null;

        /**
         * Proprietary value, or null when an ISO code is set.
         */
        proprietary: string | null;
      }
    }
  }

  /**
   * The account the payment was sent to.
   */
  export interface PayeeAccount {
    /**
     * Account number or IBAN, or null if the account has none.
     */
    account_number: string | null;

    /**
     * BIC of the bank named in the payment message, or of the account when the message
     * names none. The clearing system and member id when there is no BIC. Null if
     * unknown.
     */
    bank: string | null;

    /**
     * Name of the account holder.
     */
    holder_name: string;
  }

  /**
   * A party to the payment, such as the payer or the payee.
   */
  export interface Payer {
    /**
     * ISO 3166-1 alpha-2 country of residence of the party.
     */
    country_of_residence: string | null;

    /**
     * Name of the party.
     */
    name: string | null;

    /**
     * Identifiers of an organisation.
     */
    organisation_identification: Payer.OrganisationIdentification | null;

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    postal_address: Payer.PostalAddress | null;
  }

  export namespace Payer {
    /**
     * Identifiers of an organisation.
     */
    export interface OrganisationIdentification {
      /**
       * BIC that identifies the organisation.
       */
      any_bic: string | null;

      /**
       * Legal Entity Identifier of the organisation.
       */
      lei: string | null;

      /**
       * Other identifiers of the organisation, such as a registration number.
       */
      other: Array<OrganisationIdentification.Other>;
    }

    export namespace OrganisationIdentification {
      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    export interface PostalAddress {
      /**
       * Further unstructured address lines.
       */
      additional_lines: Array<string>;

      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      address_type: PostalAddress.AddressType | null;

      /**
       * Name of the building, when it has one.
       */
      building_name: string | null;

      /**
       * Number that identifies the building on its street.
       */
      building_number: string | null;

      /**
       * Care-of recipient.
       */
      care_of: string | null;

      /**
       * City or locality.
       */
      city: string | null;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: string | null;

      /**
       * Department within the organisation.
       */
      department: string | null;

      /**
       * Subdivision of the country, such as a county or district, below the state.
       */
      district_name: string | null;

      /**
       * Floor or storey within the building.
       */
      floor: string | null;

      /**
       * Primary street address line.
       */
      line_1: string | null;

      /**
       * Secondary street address line.
       */
      line_2: string | null;

      /**
       * Post office box.
       */
      post_box: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string | null;

      /**
       * Room within the building or unit.
       */
      room: string | null;

      /**
       * State, province, or region.
       */
      state: string | null;

      /**
       * Name of the street or thoroughfare, without the building number.
       */
      street_name: string | null;

      /**
       * Sub-department within the department.
       */
      sub_department: string | null;

      /**
       * Location within the town.
       */
      town_location_name: string | null;

      /**
       * Suite, apartment or unit within the building.
       */
      unit_number: string | null;
    }

    export namespace PostalAddress {
      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      export interface AddressType {
        /**
         * ISO 20022 external code, or null when the value is proprietary.
         */
        code: string | null;

        /**
         * Proprietary value, or null when an ISO code is set.
         */
        proprietary: string | null;
      }
    }
  }

  /**
   * The account the payment was sent from.
   */
  export interface PayerAccount {
    /**
     * Account number or IBAN, or null if the account has none.
     */
    account_number: string | null;

    /**
     * BIC of the bank named in the payment message, or of the account when the message
     * names none. The clearing system and member id when there is no BIC. Null if
     * unknown.
     */
    bank: string | null;

    /**
     * Name of the account holder.
     */
    holder_name: string;
  }

  /**
   * Kind of payment and how it is processed, or null if not reported.
   */
  export interface PaymentType {
    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    category_purpose: PaymentType.CategoryPurpose | null;

    /**
     * Clearing channel of the payment. Null if not reported.
     */
    clearing_channel: 'RTGS' | 'RTNS' | 'MPNS' | 'BOOK' | null;

    /**
     * Priority of the instruction. Null if not reported.
     */
    instruction_priority: 'HIGH' | 'NORM' | null;

    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    local_instrument: PaymentType.LocalInstrument | null;

    /**
     * Service levels of the payment, such as G001 for SWIFT gpi.
     */
    service_level: Array<PaymentType.ServiceLevel>;
  }

  export namespace PaymentType {
    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    export interface CategoryPurpose {
      /**
       * ISO 20022 external code, or null when the value is proprietary.
       */
      code: string | null;

      /**
       * Proprietary value, or null when an ISO code is set.
       */
      proprietary: string | null;
    }

    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    export interface LocalInstrument {
      /**
       * ISO 20022 external code, or null when the value is proprietary.
       */
      code: string | null;

      /**
       * Proprietary value, or null when an ISO code is set.
       */
      proprietary: string | null;
    }

    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    export interface ServiceLevel {
      /**
       * ISO 20022 external code, or null when the value is proprietary.
       */
      code: string | null;

      /**
       * Proprietary value, or null when an ISO code is set.
       */
      proprietary: string | null;
    }
  }

  /**
   * References that identify the payment, or null if none were reported.
   */
  export interface References {
    /**
     * Reference the clearing system assigned to the payment.
     */
    clearing_system_reference: string | null;

    /**
     * End-to-end id assigned by the initiating party.
     */
    end_to_end_id: string | null;

    /**
     * Instruction id between the instructing and instructed banks.
     */
    instruction_id: string | null;

    /**
     * Id of the message that carried the payment.
     */
    message_id: string | null;

    /**
     * Transaction id set by the first instructing bank.
     */
    transaction_id: string | null;

    /**
     * Unique end-to-end transaction reference (UETR).
     */
    uetr: string | null;
  }

  /**
   * Information the payment carries for the payee, or null if none was reported.
   */
  export interface Remittance {
    /**
     * Structured remittance information.
     */
    structured: Array<Remittance.Structured>;

    /**
     * Free-text remittance information.
     */
    unstructured: Array<string>;
  }

  export namespace Remittance {
    /**
     * Structured remittance information.
     */
    export interface Structured {
      /**
       * More remittance information.
       */
      additional_information: Array<string>;

      /**
       * Reference the payee set, or null if not reported.
       */
      creditor_reference: Structured.CreditorReference | null;

      /**
       * A party to the payment, such as the payer or the payee.
       */
      invoicee: Structured.Invoicee | null;

      /**
       * A party to the payment, such as the payer or the payee.
       */
      invoicer: Structured.Invoicer | null;

      /**
       * Amounts of the documents, or null if not reported.
       */
      referred_document_amount: Structured.ReferredDocumentAmount | null;

      /**
       * Documents the payment settles, such as invoices.
       */
      referred_documents: Array<Structured.ReferredDocument>;
    }

    export namespace Structured {
      /**
       * Reference the payee set, or null if not reported.
       */
      export interface CreditorReference {
        /**
         * Reference the payee set for the payment.
         */
        reference: string;

        /**
         * Kind of creditor reference, or null if not reported.
         */
        type: CreditorReference.Type | null;
      }

      export namespace CreditorReference {
        /**
         * Kind of creditor reference, or null if not reported.
         */
        export interface Type {
          /**
           * ISO 20022 document type code.
           */
          code: string | null;

          /**
           * Issuer of the document type.
           */
          issuer: string | null;

          /**
           * Proprietary document type.
           */
          proprietary: string | null;
        }
      }

      /**
       * A party to the payment, such as the payer or the payee.
       */
      export interface Invoicee {
        /**
         * ISO 3166-1 alpha-2 country of residence of the party.
         */
        country_of_residence: string | null;

        /**
         * Name of the party.
         */
        name: string | null;

        /**
         * Identifiers of an organisation.
         */
        organisation_identification: Invoicee.OrganisationIdentification | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Invoicee.PostalAddress | null;
      }

      export namespace Invoicee {
        /**
         * Identifiers of an organisation.
         */
        export interface OrganisationIdentification {
          /**
           * BIC that identifies the organisation.
           */
          any_bic: string | null;

          /**
           * Legal Entity Identifier of the organisation.
           */
          lei: string | null;

          /**
           * Other identifiers of the organisation, such as a registration number.
           */
          other: Array<OrganisationIdentification.Other>;
        }

        export namespace OrganisationIdentification {
          /**
           * An identifier under a named scheme.
           */
          export interface Other {
            /**
             * Identifier value.
             */
            id: string;

            /**
             * Entity that issued the identifier, or null if not reported.
             */
            issuer: string | null;

            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            scheme: Other.Scheme | null;
          }

          export namespace Other {
            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            export interface Scheme {
              /**
               * ISO 20022 external code, or null when the value is proprietary.
               */
              code: string | null;

              /**
               * Proprietary value, or null when an ISO code is set.
               */
              proprietary: string | null;
            }
          }
        }

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * A party to the payment, such as the payer or the payee.
       */
      export interface Invoicer {
        /**
         * ISO 3166-1 alpha-2 country of residence of the party.
         */
        country_of_residence: string | null;

        /**
         * Name of the party.
         */
        name: string | null;

        /**
         * Identifiers of an organisation.
         */
        organisation_identification: Invoicer.OrganisationIdentification | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Invoicer.PostalAddress | null;
      }

      export namespace Invoicer {
        /**
         * Identifiers of an organisation.
         */
        export interface OrganisationIdentification {
          /**
           * BIC that identifies the organisation.
           */
          any_bic: string | null;

          /**
           * Legal Entity Identifier of the organisation.
           */
          lei: string | null;

          /**
           * Other identifiers of the organisation, such as a registration number.
           */
          other: Array<OrganisationIdentification.Other>;
        }

        export namespace OrganisationIdentification {
          /**
           * An identifier under a named scheme.
           */
          export interface Other {
            /**
             * Identifier value.
             */
            id: string;

            /**
             * Entity that issued the identifier, or null if not reported.
             */
            issuer: string | null;

            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            scheme: Other.Scheme | null;
          }

          export namespace Other {
            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            export interface Scheme {
              /**
               * ISO 20022 external code, or null when the value is proprietary.
               */
              code: string | null;

              /**
               * Proprietary value, or null when an ISO code is set.
               */
              proprietary: string | null;
            }
          }
        }

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Amounts of the documents, or null if not reported.
       */
      export interface ReferredDocumentAmount {
        /**
         * Adjustments to the amount due.
         */
        adjustments: Array<ReferredDocumentAmount.Adjustment>;

        /**
         * An amount in a currency.
         */
        credit_note: ReferredDocumentAmount.CreditNote | null;

        /**
         * Discounts applied.
         */
        discount_applied: Array<ReferredDocumentAmount.DiscountApplied>;

        /**
         * An amount in a currency.
         */
        due_payable: ReferredDocumentAmount.DuePayable | null;

        /**
         * An amount in a currency.
         */
        remitted: ReferredDocumentAmount.Remitted | null;

        /**
         * Tax amounts.
         */
        tax: Array<ReferredDocumentAmount.Tax>;
      }

      export namespace ReferredDocumentAmount {
        /**
         * An adjustment to the amount due.
         */
        export interface Adjustment {
          /**
           * More detail on the adjustment.
           */
          additional_information: string | null;

          /**
           * Adjustment amount.
           */
          amount: Adjustment.Amount;

          /**
           * Whether the adjustment credits or debits. Null if not reported.
           */
          direction: 'CRDT' | 'DBIT' | null;

          /**
           * Reason for the adjustment.
           */
          reason: string | null;
        }

        export namespace Adjustment {
          /**
           * Adjustment amount.
           */
          export interface Amount {
            /**
             * Amount as a string decimal (e.g. "100.50").
             */
            amount: string;

            /**
             * ISO 4217 currency code of the amount.
             */
            currency: string;
          }
        }

        /**
         * An amount in a currency.
         */
        export interface CreditNote {
          /**
           * Amount as a string decimal (e.g. "100.50").
           */
          amount: string;

          /**
           * ISO 4217 currency code of the amount.
           */
          currency: string;
        }

        /**
         * An amount of a named kind.
         */
        export interface DiscountApplied {
          /**
           * The amount.
           */
          amount: DiscountApplied.Amount;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          type: DiscountApplied.Type | null;
        }

        export namespace DiscountApplied {
          /**
           * The amount.
           */
          export interface Amount {
            /**
             * Amount as a string decimal (e.g. "100.50").
             */
            amount: string;

            /**
             * ISO 4217 currency code of the amount.
             */
            currency: string;
          }

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface Type {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }

        /**
         * An amount in a currency.
         */
        export interface DuePayable {
          /**
           * Amount as a string decimal (e.g. "100.50").
           */
          amount: string;

          /**
           * ISO 4217 currency code of the amount.
           */
          currency: string;
        }

        /**
         * An amount in a currency.
         */
        export interface Remitted {
          /**
           * Amount as a string decimal (e.g. "100.50").
           */
          amount: string;

          /**
           * ISO 4217 currency code of the amount.
           */
          currency: string;
        }

        /**
         * An amount of a named kind.
         */
        export interface Tax {
          /**
           * The amount.
           */
          amount: Tax.Amount;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          type: Tax.Type | null;
        }

        export namespace Tax {
          /**
           * The amount.
           */
          export interface Amount {
            /**
             * Amount as a string decimal (e.g. "100.50").
             */
            amount: string;

            /**
             * ISO 4217 currency code of the amount.
             */
            currency: string;
          }

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface Type {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * A document the payment settles.
       */
      export interface ReferredDocument {
        /**
         * Number of the document.
         */
        number: string | null;

        /**
         * Date of the document.
         */
        related_date: string | null;

        /**
         * Kind of document, or null if not reported.
         */
        type: ReferredDocument.Type | null;
      }

      export namespace ReferredDocument {
        /**
         * Kind of document, or null if not reported.
         */
        export interface Type {
          /**
           * ISO 20022 document type code.
           */
          code: string | null;

          /**
           * Issuer of the document type.
           */
          issuer: string | null;

          /**
           * Proprietary document type.
           */
          proprietary: string | null;
        }
      }
    }
  }

  /**
   * The SWIFT route Augustus chose for the payment, or null if the payout was not
   * routed.
   */
  export interface Route {
    /**
     * The payee's bank.
     */
    creditor_agent: Route.CreditorAgent;

    /**
     * The first bank Augustus sent the payment to.
     */
    instructed_agent: Route.InstructedAgent;

    /**
     * Banks between the instructed bank and the payee bank, in order.
     */
    intermediary_agents: Array<Route.IntermediaryAgent>;
  }

  export namespace Route {
    /**
     * The payee's bank.
     */
    export interface CreditorAgent {
      /**
       * Location of the bank, or null if not known.
       */
      address: CreditorAgent.Address | null;

      /**
       * BIC of the bank.
       */
      bic: string;

      /**
       * Name of the bank, or null if not known.
       */
      name: string | null;
    }

    export namespace CreditorAgent {
      /**
       * Location of the bank, or null if not known.
       */
      export interface Address {
        /**
         * City of the bank.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code of the bank.
         */
        country_code: string;

        /**
         * State, province, or region of the bank, or null if not known.
         */
        state: string | null;
      }
    }

    /**
     * The first bank Augustus sent the payment to.
     */
    export interface InstructedAgent {
      /**
       * Location of the bank, or null if not known.
       */
      address: InstructedAgent.Address | null;

      /**
       * BIC of the bank.
       */
      bic: string;

      /**
       * Name of the bank, or null if not known.
       */
      name: string | null;

      /**
       * ABA routing number of the bank, or null if not set.
       */
      routing_number: string | null;
    }

    export namespace InstructedAgent {
      /**
       * Location of the bank, or null if not known.
       */
      export interface Address {
        /**
         * City of the bank.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code of the bank.
         */
        country_code: string;

        /**
         * State, province, or region of the bank, or null if not known.
         */
        state: string | null;
      }
    }

    /**
     * A bank on the route of the payment.
     */
    export interface IntermediaryAgent {
      /**
       * Location of the bank, or null if not known.
       */
      address: IntermediaryAgent.Address | null;

      /**
       * BIC of the bank.
       */
      bic: string;

      /**
       * Name of the bank, or null if not known.
       */
      name: string | null;
    }

    export namespace IntermediaryAgent {
      /**
       * Location of the bank, or null if not known.
       */
      export interface Address {
        /**
         * City of the bank.
         */
        city: string;

        /**
         * ISO 3166-1 alpha-2 country code of the bank.
         */
        country_code: string;

        /**
         * State, province, or region of the bank, or null if not known.
         */
        state: string | null;
      }
    }
  }

  /**
   * Amounts, dates and charges of the settlement, or null if not reported.
   */
  export interface Settlement {
    /**
     * Time the payment was accepted, in ISO 8601 UTC.
     */
    acceptance_date_time: string | null;

    /**
     * Who pays the charges: DEBT the payer, CRED the payee, SHAR shared, SLEV per
     * service level.
     */
    charge_bearer: 'DEBT' | 'CRED' | 'SHAR' | 'SLEV' | null;

    /**
     * Charges taken from the payment.
     */
    charges: Array<Settlement.Charge>;

    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    clearing_system: Settlement.ClearingSystem | null;

    /**
     * Amount expressed in the payer currency, or null if not reported.
     */
    equivalent_amount: Settlement.EquivalentAmount | null;

    /**
     * Exchange rate applied to the payment.
     */
    exchange_rate: string | null;

    /**
     * Id of the foreign exchange contract.
     */
    fx_contract_id: string | null;

    /**
     * An amount in a currency.
     */
    instructed_amount: Settlement.InstructedAmount | null;

    /**
     * An amount in a currency.
     */
    interbank_amount: Settlement.InterbankAmount | null;

    /**
     * How the banks settled the payment. Null if not reported.
     */
    method: 'CLRG' | 'INDA' | 'INGA' | 'COVE' | null;

    /**
     * Kind of exchange rate: spot, sale, or agreed. Null if not reported.
     */
    rate_type: 'SPOT' | 'SALE' | 'AGRD' | null;

    /**
     * Date the payer requested for the payment.
     */
    requested_date: string | null;

    /**
     * Date the banks settled the payment.
     */
    settlement_date: string | null;

    /**
     * Times the settlement administrator debited and credited the payment, or null if
     * not reported.
     */
    settlement_time_indication: Settlement.SettlementTimeIndication | null;

    /**
     * Times the payer requested for settlement, or null if not reported.
     */
    settlement_time_request: Settlement.SettlementTimeRequest | null;
  }

  export namespace Settlement {
    /**
     * A charge taken from the payment.
     */
    export interface Charge {
      /**
       * A bank that took part in the payment.
       */
      agent: Charge.Agent | null;

      /**
       * Charge amount.
       */
      amount: Charge.Amount;
    }

    export namespace Charge {
      /**
       * A bank that took part in the payment.
       */
      export interface Agent {
        /**
         * BIC of the bank.
         */
        bic: string | null;

        /**
         * Branch of the bank, or null if not reported.
         */
        branch: Agent.Branch | null;

        /**
         * Membership of the bank in a clearing system, or null if not reported.
         */
        clearing_member: Agent.ClearingMember | null;

        /**
         * Legal Entity Identifier of the bank.
         */
        lei: string | null;

        /**
         * Name of the bank.
         */
        name: string | null;

        /**
         * An identifier under a named scheme.
         */
        other: Agent.Other | null;

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        postal_address: Agent.PostalAddress | null;
      }

      export namespace Agent {
        /**
         * Branch of the bank, or null if not reported.
         */
        export interface Branch {
          /**
           * Identifier of the branch.
           */
          id: string | null;

          /**
           * Legal Entity Identifier of the branch.
           */
          lei: string | null;

          /**
           * Name of the branch.
           */
          name: string | null;

          /**
           * A postal address as reported in the payment. Fields not reported are null, and
           * additional_lines is empty.
           */
          postal_address: Branch.PostalAddress | null;
        }

        export namespace Branch {
          /**
           * A postal address as reported in the payment. Fields not reported are null, and
           * additional_lines is empty.
           */
          export interface PostalAddress {
            /**
             * Further unstructured address lines.
             */
            additional_lines: Array<string>;

            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            address_type: PostalAddress.AddressType | null;

            /**
             * Name of the building, when it has one.
             */
            building_name: string | null;

            /**
             * Number that identifies the building on its street.
             */
            building_number: string | null;

            /**
             * Care-of recipient.
             */
            care_of: string | null;

            /**
             * City or locality.
             */
            city: string | null;

            /**
             * ISO 3166-1 alpha-2 country code.
             */
            country_code: string | null;

            /**
             * Department within the organisation.
             */
            department: string | null;

            /**
             * Subdivision of the country, such as a county or district, below the state.
             */
            district_name: string | null;

            /**
             * Floor or storey within the building.
             */
            floor: string | null;

            /**
             * Primary street address line.
             */
            line_1: string | null;

            /**
             * Secondary street address line.
             */
            line_2: string | null;

            /**
             * Post office box.
             */
            post_box: string | null;

            /**
             * Postal or ZIP code.
             */
            postal_code: string | null;

            /**
             * Room within the building or unit.
             */
            room: string | null;

            /**
             * State, province, or region.
             */
            state: string | null;

            /**
             * Name of the street or thoroughfare, without the building number.
             */
            street_name: string | null;

            /**
             * Sub-department within the department.
             */
            sub_department: string | null;

            /**
             * Location within the town.
             */
            town_location_name: string | null;

            /**
             * Suite, apartment or unit within the building.
             */
            unit_number: string | null;
          }

          export namespace PostalAddress {
            /**
             * An ISO 20022 code, or a proprietary value when no code applies.
             */
            export interface AddressType {
              /**
               * ISO 20022 external code, or null when the value is proprietary.
               */
              code: string | null;

              /**
               * Proprietary value, or null when an ISO code is set.
               */
              proprietary: string | null;
            }
          }
        }

        /**
         * Membership of the bank in a clearing system, or null if not reported.
         */
        export interface ClearingMember {
          /**
           * Member id of the bank in the clearing system, such as an ABA routing number.
           */
          member_id: string;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          system: ClearingMember.System | null;
        }

        export namespace ClearingMember {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface System {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }

        /**
         * An identifier under a named scheme.
         */
        export interface Other {
          /**
           * Identifier value.
           */
          id: string;

          /**
           * Entity that issued the identifier, or null if not reported.
           */
          issuer: string | null;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          scheme: Other.Scheme | null;
        }

        export namespace Other {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface Scheme {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }

        /**
         * A postal address as reported in the payment. Fields not reported are null, and
         * additional_lines is empty.
         */
        export interface PostalAddress {
          /**
           * Further unstructured address lines.
           */
          additional_lines: Array<string>;

          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          address_type: PostalAddress.AddressType | null;

          /**
           * Name of the building, when it has one.
           */
          building_name: string | null;

          /**
           * Number that identifies the building on its street.
           */
          building_number: string | null;

          /**
           * Care-of recipient.
           */
          care_of: string | null;

          /**
           * City or locality.
           */
          city: string | null;

          /**
           * ISO 3166-1 alpha-2 country code.
           */
          country_code: string | null;

          /**
           * Department within the organisation.
           */
          department: string | null;

          /**
           * Subdivision of the country, such as a county or district, below the state.
           */
          district_name: string | null;

          /**
           * Floor or storey within the building.
           */
          floor: string | null;

          /**
           * Primary street address line.
           */
          line_1: string | null;

          /**
           * Secondary street address line.
           */
          line_2: string | null;

          /**
           * Post office box.
           */
          post_box: string | null;

          /**
           * Postal or ZIP code.
           */
          postal_code: string | null;

          /**
           * Room within the building or unit.
           */
          room: string | null;

          /**
           * State, province, or region.
           */
          state: string | null;

          /**
           * Name of the street or thoroughfare, without the building number.
           */
          street_name: string | null;

          /**
           * Sub-department within the department.
           */
          sub_department: string | null;

          /**
           * Location within the town.
           */
          town_location_name: string | null;

          /**
           * Suite, apartment or unit within the building.
           */
          unit_number: string | null;
        }

        export namespace PostalAddress {
          /**
           * An ISO 20022 code, or a proprietary value when no code applies.
           */
          export interface AddressType {
            /**
             * ISO 20022 external code, or null when the value is proprietary.
             */
            code: string | null;

            /**
             * Proprietary value, or null when an ISO code is set.
             */
            proprietary: string | null;
          }
        }
      }

      /**
       * Charge amount.
       */
      export interface Amount {
        /**
         * Amount as a string decimal (e.g. "100.50").
         */
        amount: string;

        /**
         * ISO 4217 currency code of the amount.
         */
        currency: string;
      }
    }

    /**
     * An ISO 20022 code, or a proprietary value when no code applies.
     */
    export interface ClearingSystem {
      /**
       * ISO 20022 external code, or null when the value is proprietary.
       */
      code: string | null;

      /**
       * Proprietary value, or null when an ISO code is set.
       */
      proprietary: string | null;
    }

    /**
     * Amount expressed in the payer currency, or null if not reported.
     */
    export interface EquivalentAmount {
      /**
       * Amount in the currency the payer holds.
       */
      amount: EquivalentAmount.Amount;

      /**
       * ISO 4217 currency the payment is sent in.
       */
      currency_of_transfer: string;
    }

    export namespace EquivalentAmount {
      /**
       * Amount in the currency the payer holds.
       */
      export interface Amount {
        /**
         * Amount as a string decimal (e.g. "100.50").
         */
        amount: string;

        /**
         * ISO 4217 currency code of the amount.
         */
        currency: string;
      }
    }

    /**
     * An amount in a currency.
     */
    export interface InstructedAmount {
      /**
       * Amount as a string decimal (e.g. "100.50").
       */
      amount: string;

      /**
       * ISO 4217 currency code of the amount.
       */
      currency: string;
    }

    /**
     * An amount in a currency.
     */
    export interface InterbankAmount {
      /**
       * Amount as a string decimal (e.g. "100.50").
       */
      amount: string;

      /**
       * ISO 4217 currency code of the amount.
       */
      currency: string;
    }

    /**
     * Times the settlement administrator debited and credited the payment, or null if
     * not reported.
     */
    export interface SettlementTimeIndication {
      /**
       * Time the settlement administrator credited the payment, in ISO 8601 UTC. Not the
       * time the payee account was credited, which can be later.
       */
      credit_date_time: string | null;

      /**
       * Time the settlement administrator debited the payment, in ISO 8601 UTC. Not the
       * time the payer account was debited.
       */
      debit_date_time: string | null;
    }

    /**
     * Times the payer requested for settlement, or null if not reported.
     */
    export interface SettlementTimeRequest {
      /**
       * Deadline for confirmed credit to CLS Bank's account at the central bank.
       */
      closing_time: string | null;

      /**
       * Earliest time the payment could settle.
       */
      from_time: string | null;

      /**
       * Time after which the payment would be rejected.
       */
      reject_time: string | null;

      /**
       * Latest time the payment could settle.
       */
      till_time: string | null;
    }
  }

  /**
   * A party to the payment, such as the payer or the payee.
   */
  export interface UltimatePayee {
    /**
     * ISO 3166-1 alpha-2 country of residence of the party.
     */
    country_of_residence: string | null;

    /**
     * Name of the party.
     */
    name: string | null;

    /**
     * Identifiers of an organisation.
     */
    organisation_identification: UltimatePayee.OrganisationIdentification | null;

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    postal_address: UltimatePayee.PostalAddress | null;
  }

  export namespace UltimatePayee {
    /**
     * Identifiers of an organisation.
     */
    export interface OrganisationIdentification {
      /**
       * BIC that identifies the organisation.
       */
      any_bic: string | null;

      /**
       * Legal Entity Identifier of the organisation.
       */
      lei: string | null;

      /**
       * Other identifiers of the organisation, such as a registration number.
       */
      other: Array<OrganisationIdentification.Other>;
    }

    export namespace OrganisationIdentification {
      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    export interface PostalAddress {
      /**
       * Further unstructured address lines.
       */
      additional_lines: Array<string>;

      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      address_type: PostalAddress.AddressType | null;

      /**
       * Name of the building, when it has one.
       */
      building_name: string | null;

      /**
       * Number that identifies the building on its street.
       */
      building_number: string | null;

      /**
       * Care-of recipient.
       */
      care_of: string | null;

      /**
       * City or locality.
       */
      city: string | null;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: string | null;

      /**
       * Department within the organisation.
       */
      department: string | null;

      /**
       * Subdivision of the country, such as a county or district, below the state.
       */
      district_name: string | null;

      /**
       * Floor or storey within the building.
       */
      floor: string | null;

      /**
       * Primary street address line.
       */
      line_1: string | null;

      /**
       * Secondary street address line.
       */
      line_2: string | null;

      /**
       * Post office box.
       */
      post_box: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string | null;

      /**
       * Room within the building or unit.
       */
      room: string | null;

      /**
       * State, province, or region.
       */
      state: string | null;

      /**
       * Name of the street or thoroughfare, without the building number.
       */
      street_name: string | null;

      /**
       * Sub-department within the department.
       */
      sub_department: string | null;

      /**
       * Location within the town.
       */
      town_location_name: string | null;

      /**
       * Suite, apartment or unit within the building.
       */
      unit_number: string | null;
    }

    export namespace PostalAddress {
      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      export interface AddressType {
        /**
         * ISO 20022 external code, or null when the value is proprietary.
         */
        code: string | null;

        /**
         * Proprietary value, or null when an ISO code is set.
         */
        proprietary: string | null;
      }
    }
  }

  /**
   * A party to the payment, such as the payer or the payee.
   */
  export interface UltimatePayer {
    /**
     * ISO 3166-1 alpha-2 country of residence of the party.
     */
    country_of_residence: string | null;

    /**
     * Name of the party.
     */
    name: string | null;

    /**
     * Identifiers of an organisation.
     */
    organisation_identification: UltimatePayer.OrganisationIdentification | null;

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    postal_address: UltimatePayer.PostalAddress | null;
  }

  export namespace UltimatePayer {
    /**
     * Identifiers of an organisation.
     */
    export interface OrganisationIdentification {
      /**
       * BIC that identifies the organisation.
       */
      any_bic: string | null;

      /**
       * Legal Entity Identifier of the organisation.
       */
      lei: string | null;

      /**
       * Other identifiers of the organisation, such as a registration number.
       */
      other: Array<OrganisationIdentification.Other>;
    }

    export namespace OrganisationIdentification {
      /**
       * An identifier under a named scheme.
       */
      export interface Other {
        /**
         * Identifier value.
         */
        id: string;

        /**
         * Entity that issued the identifier, or null if not reported.
         */
        issuer: string | null;

        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        scheme: Other.Scheme | null;
      }

      export namespace Other {
        /**
         * An ISO 20022 code, or a proprietary value when no code applies.
         */
        export interface Scheme {
          /**
           * ISO 20022 external code, or null when the value is proprietary.
           */
          code: string | null;

          /**
           * Proprietary value, or null when an ISO code is set.
           */
          proprietary: string | null;
        }
      }
    }

    /**
     * A postal address as reported in the payment. Fields not reported are null, and
     * additional_lines is empty.
     */
    export interface PostalAddress {
      /**
       * Further unstructured address lines.
       */
      additional_lines: Array<string>;

      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      address_type: PostalAddress.AddressType | null;

      /**
       * Name of the building, when it has one.
       */
      building_name: string | null;

      /**
       * Number that identifies the building on its street.
       */
      building_number: string | null;

      /**
       * Care-of recipient.
       */
      care_of: string | null;

      /**
       * City or locality.
       */
      city: string | null;

      /**
       * ISO 3166-1 alpha-2 country code.
       */
      country_code: string | null;

      /**
       * Department within the organisation.
       */
      department: string | null;

      /**
       * Subdivision of the country, such as a county or district, below the state.
       */
      district_name: string | null;

      /**
       * Floor or storey within the building.
       */
      floor: string | null;

      /**
       * Primary street address line.
       */
      line_1: string | null;

      /**
       * Secondary street address line.
       */
      line_2: string | null;

      /**
       * Post office box.
       */
      post_box: string | null;

      /**
       * Postal or ZIP code.
       */
      postal_code: string | null;

      /**
       * Room within the building or unit.
       */
      room: string | null;

      /**
       * State, province, or region.
       */
      state: string | null;

      /**
       * Name of the street or thoroughfare, without the building number.
       */
      street_name: string | null;

      /**
       * Sub-department within the department.
       */
      sub_department: string | null;

      /**
       * Location within the town.
       */
      town_location_name: string | null;

      /**
       * Suite, apartment or unit within the building.
       */
      unit_number: string | null;
    }

    export namespace PostalAddress {
      /**
       * An ISO 20022 code, or a proprietary value when no code applies.
       */
      export interface AddressType {
        /**
         * ISO 20022 external code, or null when the value is proprietary.
         */
        code: string | null;

        /**
         * Proprietary value, or null when an ISO code is set.
         */
        proprietary: string | null;
      }
    }
  }
}

export interface PayoutCreateParams {
  /**
   * ID of the account to debit.
   */
  account_id: string;

  /**
   * Amount as a string decimal (e.g. "100.50").
   */
  amount: string;

  /**
   * ID of the saved counterparty that receives the money.
   */
  counterparty_id: string;

  /**
   * Currency code (ISO 4217 or crypto).
   */
  currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

  /**
   * Set of up to 50 key-value string pairs you can attach to store structured
   * information, such as correlating this resource with an object in your own
   * system. Keys may be up to 40 characters and values up to 500 characters.
   */
  metadata?: { [key: string]: string } | null;

  /**
   * ISO 20022 external purpose code. Only supported on fedwire and swift payouts.
   */
  purpose_code?:
    | 'BKDF'
    | 'BKFE'
    | 'BKFM'
    | 'BKIP'
    | 'BKPP'
    | 'CBLK'
    | 'CDCB'
    | 'CDCD'
    | 'CDCS'
    | 'CDDP'
    | 'CDOC'
    | 'CDQC'
    | 'ETUP'
    | 'FCOL'
    | 'MTUP'
    | 'ACCT'
    | 'CASH'
    | 'COLL'
    | 'CSDB'
    | 'DEPT'
    | 'INTC'
    | 'INTP'
    | 'LIMA'
    | 'NETT'
    | 'BFWD'
    | 'CCIR'
    | 'CCPC'
    | 'CCPM'
    | 'CCSM'
    | 'CRDS'
    | 'CRPR'
    | 'CRSP'
    | 'CRTL'
    | 'EQPT'
    | 'EQUS'
    | 'EXPT'
    | 'EXTD'
    | 'FIXI'
    | 'FWBC'
    | 'FWCC'
    | 'FWSB'
    | 'FWSC'
    | 'MARG'
    | 'MBSB'
    | 'MBSC'
    | 'MGCC'
    | 'MGSC'
    | 'OCCC'
    | 'OPBC'
    | 'OPCC'
    | 'OPSB'
    | 'OPSC'
    | 'OPTN'
    | 'OTCD'
    | 'REPO'
    | 'RPBC'
    | 'RPCC'
    | 'RPSB'
    | 'RPSC'
    | 'RVPO'
    | 'SBSC'
    | 'SCIE'
    | 'SCIR'
    | 'SCRP'
    | 'SHBC'
    | 'SHCC'
    | 'SHSL'
    | 'SLEB'
    | 'SLOA'
    | 'SWBC'
    | 'SWCC'
    | 'SWPT'
    | 'SWSB'
    | 'SWSC'
    | 'TBAS'
    | 'TBBC'
    | 'TBCC'
    | 'TRCP'
    | 'AGRT'
    | 'AREN'
    | 'BEXP'
    | 'BOCE'
    | 'COMC'
    | 'CPYR'
    | 'GDDS'
    | 'GDSV'
    | 'GSCB'
    | 'LICF'
    | 'MP2B'
    | 'POPE'
    | 'ROYA'
    | 'SCVE'
    | 'SERV'
    | 'SUBS'
    | 'SUPP'
    | 'TRAD'
    | 'CHAR'
    | 'COMT'
    | 'MP2P'
    | 'ECPG'
    | 'ECPR'
    | 'ECPU'
    | 'EPAY'
    | 'CLPR'
    | 'COMP'
    | 'DBTC'
    | 'GOVI'
    | 'HLRP'
    | 'HLST'
    | 'INPC'
    | 'INPR'
    | 'INSC'
    | 'INSU'
    | 'INTE'
    | 'LBRI'
    | 'LIFI'
    | 'LOAN'
    | 'LOAR'
    | 'PENO'
    | 'PPTI'
    | 'RELG'
    | 'RINP'
    | 'TRFD'
    | 'FORW'
    | 'FXNT'
    | 'ADMG'
    | 'ADVA'
    | 'BCDM'
    | 'BCFG'
    | 'BLDM'
    | 'BNET'
    | 'CBFF'
    | 'CBFR'
    | 'CCRD'
    | 'CDBL'
    | 'CFEE'
    | 'CGDD'
    | 'CORT'
    | 'COST'
    | 'CPKC'
    | 'DCRD'
    | 'DSMT'
    | 'DVPM'
    | 'EDUC'
    | 'FACT'
    | 'FAND'
    | 'FCPM'
    | 'FEES'
    | 'GIFT'
    | 'GOVT'
    | 'ICCP'
    | 'IDCP'
    | 'IHRP'
    | 'INSM'
    | 'IVPT'
    | 'MCDM'
    | 'MCFG'
    | 'MSVC'
    | 'NOWS'
    | 'OCDM'
    | 'OCFG'
    | 'OFEE'
    | 'OTHR'
    | 'PADD'
    | 'PTSP'
    | 'RCKE'
    | 'RCPT'
    | 'REBT'
    | 'REFU'
    | 'RENT'
    | 'REOD'
    | 'RIMB'
    | 'RPNT'
    | 'RRBN'
    | 'RRCT'
    | 'RRTP'
    | 'RVPM'
    | 'SLPI'
    | 'SPLT'
    | 'STDY'
    | 'TBAN'
    | 'TBIL'
    | 'TCSC'
    | 'TELI'
    | 'TMPG'
    | 'TPRI'
    | 'TPRP'
    | 'TRNC'
    | 'TRVC'
    | 'WEBI'
    | 'IPAY'
    | 'IPCA'
    | 'IPDO'
    | 'IPEA'
    | 'IPEC'
    | 'IPEW'
    | 'IPPS'
    | 'IPRT'
    | 'IPU2'
    | 'IPUW'
    | 'ANNI'
    | 'CAFI'
    | 'CFDI'
    | 'CMDT'
    | 'DERI'
    | 'DIVD'
    | 'FREX'
    | 'HEDG'
    | 'INVS'
    | 'PRME'
    | 'SAVG'
    | 'SECU'
    | 'SEPI'
    | 'TREA'
    | 'UNIT'
    | 'FNET'
    | 'FUTR'
    | 'ANTS'
    | 'CVCF'
    | 'DMEQ'
    | 'DNTS'
    | 'HLTC'
    | 'HLTI'
    | 'HSPC'
    | 'ICRF'
    | 'LTCF'
    | 'MAFC'
    | 'MARF'
    | 'MDCS'
    | 'VIEW'
    | 'CDEP'
    | 'SWFP'
    | 'SWPP'
    | 'SWRS'
    | 'SWUF'
    | 'ADCS'
    | 'AEMP'
    | 'ALLW'
    | 'ALMY'
    | 'BBSC'
    | 'BECH'
    | 'BENE'
    | 'BONU'
    | 'CCHD'
    | 'COMM'
    | 'CSLP'
    | 'GFRP'
    | 'GVEA'
    | 'GVEB'
    | 'GVEC'
    | 'GVED'
    | 'GWLT'
    | 'HREC'
    | 'PAYR'
    | 'PEFC'
    | 'PENS'
    | 'PRCP'
    | 'RHBS'
    | 'SALA'
    | 'SPSP'
    | 'SSBE'
    | 'LBIN'
    | 'LCOL'
    | 'LFEE'
    | 'LMEQ'
    | 'LMFI'
    | 'LMRK'
    | 'LREB'
    | 'LREV'
    | 'LSFL'
    | 'ESTX'
    | 'FWLV'
    | 'GSTX'
    | 'HSTX'
    | 'INTX'
    | 'NITX'
    | 'PTXP'
    | 'RDTX'
    | 'TAXS'
    | 'VATX'
    | 'WHLD'
    | 'TAXR'
    | 'B112'
    | 'BR12'
    | 'TLRF'
    | 'TLRR'
    | 'AIRB'
    | 'BUSB'
    | 'FERB'
    | 'RLWY'
    | 'TRPT'
    | 'CBTV'
    | 'ELEC'
    | 'ENRG'
    | 'GASB'
    | 'NWCH'
    | 'NWCM'
    | 'OTLC'
    | 'PHON'
    | 'UBIL'
    | 'WTER'
    | 'BOND'
    | 'CABD'
    | 'CAEQ'
    | 'CBCR'
    | 'DBCR'
    | 'DICL'
    | 'EQTS'
    | 'FLCR'
    | 'EFTC'
    | 'EFTD'
    | 'MOMA'
    | 'RAPI'
    | 'GAMB'
    | 'LOTT'
    | 'AMEX'
    | 'SASW'
    | 'AUCO'
    | 'PCOM'
    | 'PDEP'
    | 'PLDS'
    | 'PLRF'
    | 'GAFA'
    | 'GAHO'
    | 'CPEN'
    | 'DEPD'
    | 'RETL'
    | 'DEBT'
    | null;

  /**
   * Settlement rail the counterparty is reachable on. Selected automatically when
   * omitted. Validated against the counterparty financial address at runtime.
   * `internal` settles as an instant book transfer to another Augustus account. It
   * is accepted only when the counterparty is one and its holder name matches that
   * account.
   */
  rail?:
    | 'sepa'
    | 'sepa_instant'
    | 'faster_payments'
    | 'swift'
    | 'internal'
    | 'ach'
    | 'fedwire'
    | 'ethereum'
    | 'ethereum_sepolia'
    | 'solana'
    | 'solana_devnet'
    | 'polygon'
    | 'polygon_amoy';

  /**
   * Unstructured remittance information attached to the transfer. This appears on
   * the counterparty's bank statement. Not supported by blockchain rails.
   */
  unstructured_remittance_information?: string | null;
}

export interface PayoutListParams extends CursorPageParams {
  created_at?: PayoutListParams.CreatedAt;

  /**
   * Filter to these currency codes. Use a separate `currencies` query parameter for
   * each value (e.g. `?currencies=EUR&currencies=USD`).
   */
  currencies?: Array<'EUR' | 'GBP' | 'USD' | 'USDC'>;

  /**
   * Filter by payout rail.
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

  /**
   * Filter by payout status.
   */
  status?: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';
}

export namespace PayoutListParams {
  export interface CreatedAt {
    /**
     * Include payouts whose created_at is greater than or equal to this ISO 8601
     * timestamp.
     */
    gte?: string;

    /**
     * Include payouts whose created_at is less than or equal to this ISO 8601
     * timestamp.
     */
    lte?: string;
  }
}

export declare namespace Payouts {
  export {
    type PayoutCreateResponse as PayoutCreateResponse,
    type PayoutRetrieveResponse as PayoutRetrieveResponse,
    type PayoutListResponse as PayoutListResponse,
    type PayoutRetrieveProofOfPaymentResponse as PayoutRetrieveProofOfPaymentResponse,
    type PayoutListResponsesCursorPage as PayoutListResponsesCursorPage,
    type PayoutCreateParams as PayoutCreateParams,
    type PayoutListParams as PayoutListParams,
  };
}
