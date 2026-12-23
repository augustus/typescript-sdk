// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { Webhook } from 'standardwebhooks';

export class Webhooks extends APIResource {
  unwrap(
    body: string,
    { headers, key }: { headers: Record<string, string>; key?: string },
  ): UnwrapWebhookEvent {
    if (headers !== undefined) {
      const keyStr: string | null = key === undefined ? this._client.webhookKey : key;
      if (keyStr === null) throw new Error('Webhook key must not be null in order to unwrap');
      const wh = new Webhook(keyStr);
      wh.verify(body, headers);
    }
    return JSON.parse(body) as UnwrapWebhookEvent;
  }
}

export interface PayoutInitiatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutInitiatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout.initiated';
}

export namespace PayoutInitiatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface PayoutSubmittedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutSubmittedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout.submitted';
}

export namespace PayoutSubmittedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface PayoutSentWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutSentWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout.sent';
}

export namespace PayoutSentWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface PayoutFailedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutFailedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout.failed';
}

export namespace PayoutFailedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface PayoutReturnedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutReturnedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout.returned';
}

export namespace PayoutReturnedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface ReturnInitiatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ReturnInitiatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'return.initiated';
}

export namespace ReturnInitiatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the return.
     */
    id: string;

    /**
     * Amount as a string decimal (e.g. "100.50").
     */
    amount: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * ID of the parent deposit.
     */
    deposit_id: string;

    /**
     * Failure details when status is failed, otherwise null.
     */
    failure: Payload.Failure | null;

    /**
     * ISO 8601 UTC timestamp when the return was initiated.
     */
    initiated_at: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Payment scheme or blockchain used for the return, or null when unknown.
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
     * ISO 8601 UTC timestamp when the return was sent.
     */
    sent_at: string | null;

    /**
     * Current status of the return.
     */
    status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
     */
    tracking_reference: Payload.TrackingReference | null;

    /**
     * Transaction hash for crypto returns, or null when not known. Only blockchain
     * rails support this field.
     */
    tx_hash: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'return';
  }

  export namespace Payload {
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
       * Whether the return can be retried.
       */
      retry: boolean;
    }

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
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
}

export interface ReturnSubmittedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ReturnSubmittedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'return.submitted';
}

export namespace ReturnSubmittedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the return.
     */
    id: string;

    /**
     * Amount as a string decimal (e.g. "100.50").
     */
    amount: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * ID of the parent deposit.
     */
    deposit_id: string;

    /**
     * Failure details when status is failed, otherwise null.
     */
    failure: Payload.Failure | null;

    /**
     * ISO 8601 UTC timestamp when the return was initiated.
     */
    initiated_at: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Payment scheme or blockchain used for the return, or null when unknown.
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
     * ISO 8601 UTC timestamp when the return was sent.
     */
    sent_at: string | null;

    /**
     * Current status of the return.
     */
    status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
     */
    tracking_reference: Payload.TrackingReference | null;

    /**
     * Transaction hash for crypto returns, or null when not known. Only blockchain
     * rails support this field.
     */
    tx_hash: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'return';
  }

  export namespace Payload {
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
       * Whether the return can be retried.
       */
      retry: boolean;
    }

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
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
}

export interface ReturnSentWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ReturnSentWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'return.sent';
}

export namespace ReturnSentWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the return.
     */
    id: string;

    /**
     * Amount as a string decimal (e.g. "100.50").
     */
    amount: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * ID of the parent deposit.
     */
    deposit_id: string;

    /**
     * Failure details when status is failed, otherwise null.
     */
    failure: Payload.Failure | null;

    /**
     * ISO 8601 UTC timestamp when the return was initiated.
     */
    initiated_at: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Payment scheme or blockchain used for the return, or null when unknown.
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
     * ISO 8601 UTC timestamp when the return was sent.
     */
    sent_at: string | null;

    /**
     * Current status of the return.
     */
    status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
     */
    tracking_reference: Payload.TrackingReference | null;

    /**
     * Transaction hash for crypto returns, or null when not known. Only blockchain
     * rails support this field.
     */
    tx_hash: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'return';
  }

  export namespace Payload {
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
       * Whether the return can be retried.
       */
      retry: boolean;
    }

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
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
}

export interface ReturnFailedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ReturnFailedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'return.failed';
}

export namespace ReturnFailedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the return.
     */
    id: string;

    /**
     * Amount as a string decimal (e.g. "100.50").
     */
    amount: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * ID of the parent deposit.
     */
    deposit_id: string;

    /**
     * Failure details when status is failed, otherwise null.
     */
    failure: Payload.Failure | null;

    /**
     * ISO 8601 UTC timestamp when the return was initiated.
     */
    initiated_at: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Payment scheme or blockchain used for the return, or null when unknown.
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
     * ISO 8601 UTC timestamp when the return was sent.
     */
    sent_at: string | null;

    /**
     * Current status of the return.
     */
    status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
     */
    tracking_reference: Payload.TrackingReference | null;

    /**
     * Transaction hash for crypto returns, or null when not known. Only blockchain
     * rails support this field.
     */
    tx_hash: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'return';
  }

  export namespace Payload {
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
       * Whether the return can be retried.
       */
      retry: boolean;
    }

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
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
}

export interface ReturnReturnedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ReturnReturnedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'return.returned';
}

export namespace ReturnReturnedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the return.
     */
    id: string;

    /**
     * Amount as a string decimal (e.g. "100.50").
     */
    amount: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * ID of the parent deposit.
     */
    deposit_id: string;

    /**
     * Failure details when status is failed, otherwise null.
     */
    failure: Payload.Failure | null;

    /**
     * ISO 8601 UTC timestamp when the return was initiated.
     */
    initiated_at: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Payment scheme or blockchain used for the return, or null when unknown.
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
     * ISO 8601 UTC timestamp when the return was sent.
     */
    sent_at: string | null;

    /**
     * Current status of the return.
     */
    status: 'initiated' | 'submitted' | 'sent' | 'failed' | 'returned';

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
     */
    tracking_reference: Payload.TrackingReference | null;

    /**
     * Transaction hash for crypto returns, or null when not known. Only blockchain
     * rails support this field.
     */
    tx_hash: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'return';
  }

  export namespace Payload {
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
       * Whether the return can be retried.
       */
      retry: boolean;
    }

    /**
     * Rail network tracking identifier of the return with its type: UETR for SWIFT,
     * IMAD for Fedwire, or the 15-digit trace number for ACH. Null until the return is
     * sent, or when the rail has none.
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
}

export interface DepositSettledWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: DepositSettledWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'deposit.settled';
}

export namespace DepositSettledWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    counterparty: Payload.Counterparty | null;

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
    tracking_reference: Payload.TrackingReference | null;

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

  export namespace Payload {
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
}

export interface ConversionCreatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ConversionCreatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'conversion.created';
}

export namespace ConversionCreatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the conversion.
     */
    id: string;

    /**
     * ISO 8601 UTC timestamp when the conversion completed, or null.
     */
    completed_at: string | null;

    /**
     * ISO 8601 UTC timestamp when the conversion was created.
     */
    created_at: string;

    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    filled: Payload.Filled | null;

    /**
     * Conversion requested amounts.
     */
    intent: Payload.Intent;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * ID of the source account, or null.
     */
    source_account_id: string | null;

    /**
     * Current status of the conversion.
     */
    status: 'initiated' | 'pending' | 'completed' | 'failed';

    /**
     * ID of the target account, or null.
     */
    target_account_id: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'conversion';

    /**
     * ISO 8601 UTC timestamp when the conversion was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    export interface Filled {
      /**
       * Source amount converted, as a string decimal (e.g. "100.50").
       */
      source_amount: string;

      /**
       * Target amount the conversion pays out, as a string decimal (e.g. "100.50").
       */
      target_amount: string;
    }

    /**
     * Conversion requested amounts.
     */
    export interface Intent {
      /**
       * Source amount requested, as a string decimal (e.g. "100.50").
       */
      source_amount: string;
    }
  }
}

export interface ConversionCompletedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ConversionCompletedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'conversion.completed';
}

export namespace ConversionCompletedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the conversion.
     */
    id: string;

    /**
     * ISO 8601 UTC timestamp when the conversion completed, or null.
     */
    completed_at: string | null;

    /**
     * ISO 8601 UTC timestamp when the conversion was created.
     */
    created_at: string;

    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    filled: Payload.Filled | null;

    /**
     * Conversion requested amounts.
     */
    intent: Payload.Intent;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * ID of the source account, or null.
     */
    source_account_id: string | null;

    /**
     * Current status of the conversion.
     */
    status: 'initiated' | 'pending' | 'completed' | 'failed';

    /**
     * ID of the target account, or null.
     */
    target_account_id: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'conversion';

    /**
     * ISO 8601 UTC timestamp when the conversion was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    export interface Filled {
      /**
       * Source amount converted, as a string decimal (e.g. "100.50").
       */
      source_amount: string;

      /**
       * Target amount the conversion pays out, as a string decimal (e.g. "100.50").
       */
      target_amount: string;
    }

    /**
     * Conversion requested amounts.
     */
    export interface Intent {
      /**
       * Source amount requested, as a string decimal (e.g. "100.50").
       */
      source_amount: string;
    }
  }
}

export interface ConversionFailedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: ConversionFailedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'conversion.failed';
}

export namespace ConversionFailedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the conversion.
     */
    id: string;

    /**
     * ISO 8601 UTC timestamp when the conversion completed, or null.
     */
    completed_at: string | null;

    /**
     * ISO 8601 UTC timestamp when the conversion was created.
     */
    created_at: string;

    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    filled: Payload.Filled | null;

    /**
     * Conversion requested amounts.
     */
    intent: Payload.Intent;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * ID of the source account, or null.
     */
    source_account_id: string | null;

    /**
     * Current status of the conversion.
     */
    status: 'initiated' | 'pending' | 'completed' | 'failed';

    /**
     * ID of the target account, or null.
     */
    target_account_id: string | null;

    /**
     * Resource type discriminator.
     */
    type: 'conversion';

    /**
     * ISO 8601 UTC timestamp when the conversion was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    /**
     * Actual converted amounts, or null until the conversion fills.
     */
    export interface Filled {
      /**
       * Source amount converted, as a string decimal (e.g. "100.50").
       */
      source_amount: string;

      /**
       * Target amount the conversion pays out, as a string decimal (e.g. "100.50").
       */
      target_amount: string;
    }

    /**
     * Conversion requested amounts.
     */
    export interface Intent {
      /**
       * Source amount requested, as a string decimal (e.g. "100.50").
       */
      source_amount: string;
    }
  }
}

export interface AccountHolderActiveWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountHolderActiveWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_holder.active';
}

export namespace AccountHolderActiveWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
      | Payload.V1UsBeneficiaryDataResponse
      | Payload.V1NonUsBeneficiaryDataResponse
      | Payload.V1BusinessBeneficiaryDataResponse;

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

  export namespace Payload {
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
}

export interface AccountHolderClosedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountHolderClosedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_holder.closed';
}

export namespace AccountHolderClosedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
      | Payload.V1UsBeneficiaryDataResponse
      | Payload.V1NonUsBeneficiaryDataResponse
      | Payload.V1BusinessBeneficiaryDataResponse;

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

  export namespace Payload {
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
}

export interface AccountActivatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountActivatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account.activated';
}

export namespace AccountActivatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the account.
     */
    id: string;

    /**
     * Who holds the account. `self`: you hold the account, such as the root account of
     * an FBO program or an operating account. `customer`: one of your customers holds
     * the account, such as an FBO virtual account.
     */
    account_holder_type: 'self' | 'customer';

    /**
     * Asset type of the account.
     */
    asset_type: 'fiat' | 'crypto';

    /**
     * ISO 8601 UTC timestamp when the account was created.
     */
    created_at: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * Payment identifiers (e.g. IBAN, account number, wallet address) through which
     * this account can send or receive funds. US dollar accounts that use an ABA
     * routing number also include a companion `bic` entry for inbound wires: it
     * carries the bank’s SWIFT code, reuses the same `account_number` as the `aba`
     * entry, and leaves `local_bank_code` null.
     */
    financial_addresses: Array<
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress
    >;

    /**
     * Human-readable label for the account. For FBO accounts the label is set to the
     * account holder’s name.
     */
    label: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Editable nickname for the account. Null when no nickname is set.
     */
    nickname: string | null;

    /**
     * Current status of the account.
     */
    status: 'pending' | 'active' | 'frozen' | 'closed';

    /**
     * Resource type discriminator.
     */
    type: 'account';

    /**
     * ISO 8601 UTC timestamp when the account was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
  }
}

export interface AccountUnfrozenWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountUnfrozenWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account.unfrozen';
}

export namespace AccountUnfrozenWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the account.
     */
    id: string;

    /**
     * Who holds the account. `self`: you hold the account, such as the root account of
     * an FBO program or an operating account. `customer`: one of your customers holds
     * the account, such as an FBO virtual account.
     */
    account_holder_type: 'self' | 'customer';

    /**
     * Asset type of the account.
     */
    asset_type: 'fiat' | 'crypto';

    /**
     * ISO 8601 UTC timestamp when the account was created.
     */
    created_at: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * Payment identifiers (e.g. IBAN, account number, wallet address) through which
     * this account can send or receive funds. US dollar accounts that use an ABA
     * routing number also include a companion `bic` entry for inbound wires: it
     * carries the bank’s SWIFT code, reuses the same `account_number` as the `aba`
     * entry, and leaves `local_bank_code` null.
     */
    financial_addresses: Array<
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress
    >;

    /**
     * Human-readable label for the account. For FBO accounts the label is set to the
     * account holder’s name.
     */
    label: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Editable nickname for the account. Null when no nickname is set.
     */
    nickname: string | null;

    /**
     * Current status of the account.
     */
    status: 'pending' | 'active' | 'frozen' | 'closed';

    /**
     * Resource type discriminator.
     */
    type: 'account';

    /**
     * ISO 8601 UTC timestamp when the account was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
  }
}

export interface AccountFrozenWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountFrozenWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account.frozen';
}

export namespace AccountFrozenWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the account.
     */
    id: string;

    /**
     * Who holds the account. `self`: you hold the account, such as the root account of
     * an FBO program or an operating account. `customer`: one of your customers holds
     * the account, such as an FBO virtual account.
     */
    account_holder_type: 'self' | 'customer';

    /**
     * Asset type of the account.
     */
    asset_type: 'fiat' | 'crypto';

    /**
     * ISO 8601 UTC timestamp when the account was created.
     */
    created_at: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * Payment identifiers (e.g. IBAN, account number, wallet address) through which
     * this account can send or receive funds. US dollar accounts that use an ABA
     * routing number also include a companion `bic` entry for inbound wires: it
     * carries the bank’s SWIFT code, reuses the same `account_number` as the `aba`
     * entry, and leaves `local_bank_code` null.
     */
    financial_addresses: Array<
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress
    >;

    /**
     * Human-readable label for the account. For FBO accounts the label is set to the
     * account holder’s name.
     */
    label: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Editable nickname for the account. Null when no nickname is set.
     */
    nickname: string | null;

    /**
     * Current status of the account.
     */
    status: 'pending' | 'active' | 'frozen' | 'closed';

    /**
     * Resource type discriminator.
     */
    type: 'account';

    /**
     * ISO 8601 UTC timestamp when the account was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
  }
}

export interface AccountClosedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountClosedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account.closed';
}

export namespace AccountClosedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the account.
     */
    id: string;

    /**
     * Who holds the account. `self`: you hold the account, such as the root account of
     * an FBO program or an operating account. `customer`: one of your customers holds
     * the account, such as an FBO virtual account.
     */
    account_holder_type: 'self' | 'customer';

    /**
     * Asset type of the account.
     */
    asset_type: 'fiat' | 'crypto';

    /**
     * ISO 8601 UTC timestamp when the account was created.
     */
    created_at: string;

    /**
     * Currency code (ISO 4217 or crypto).
     */
    currency: 'EUR' | 'GBP' | 'USD' | 'USDC';

    /**
     * Payment identifiers (e.g. IBAN, account number, wallet address) through which
     * this account can send or receive funds. US dollar accounts that use an ABA
     * routing number also include a companion `bic` entry for inbound wires: it
     * carries the bank’s SWIFT code, reuses the same `account_number` as the `aba`
     * entry, and leaves `local_bank_code` null.
     */
    financial_addresses: Array<
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress
    >;

    /**
     * Human-readable label for the account. For FBO accounts the label is set to the
     * account holder’s name.
     */
    label: string;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Editable nickname for the account. Null when no nickname is set.
     */
    nickname: string | null;

    /**
     * Current status of the account.
     */
    status: 'pending' | 'active' | 'frozen' | 'closed';

    /**
     * Resource type discriminator.
     */
    type: 'account';

    /**
     * ISO 8601 UTC timestamp when the account was last updated.
     */
    updated_at: string;
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
  }
}

export interface CounterpartyPendingWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyPendingWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.pending';
}

export namespace CounterpartyPendingWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface CounterpartyActiveWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyActiveWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.active';
}

export namespace CounterpartyActiveWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface CounterpartyRejectedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyRejectedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.rejected';
}

export namespace CounterpartyRejectedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface CounterpartyBlockedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyBlockedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.blocked';
}

export namespace CounterpartyBlockedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface CounterpartyUnblockedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyUnblockedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.unblocked';
}

export namespace CounterpartyUnblockedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface CounterpartyUpdatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: CounterpartyUpdatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'counterparty.updated';
}

export namespace CounterpartyUpdatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the counterparty.
     */
    id: string;

    /**
     * ID of the account holder the counterparty belongs to, or null for your own
     * counterparties.
     */
    account_holder_id: string | null;

    /**
     * Whether payments to or from this counterparty are currently blocked.
     */
    blocked: boolean;

    /**
     * Date of birth in YYYY-MM-DD format, or null if not recorded.
     */
    date_of_birth: string | null;

    /**
     * Email address of the counterparty, or null if not recorded.
     */
    email: string | null;

    /**
     * Classification of the counterparty.
     */
    entity_type: 'business' | 'individual' | 'non_profit' | 'sole_proprietor';

    /**
     * Financial address of the counterparty.
     */
    financial_address:
      | Payload.AbaFinancialAddress
      | Payload.IbanFinancialAddress
      | Payload.SortCodeFinancialAddress
      | Payload.BicFinancialAddress
      | Payload.CryptoWalletFinancialAddress;

    /**
     * Whether the counterparty is self-owned. `false` if the counterparty is not owned
     * by you, `true` if it is.
     */
    is_self_owned: boolean;

    /**
     * National tax or identity number of the counterparty, or null if not recorded.
     */
    legal_id: string | null;

    /**
     * Set of up to 50 key-value string pairs you can attach to store structured
     * information, such as correlating this resource with an object in your own
     * system. Keys may be up to 40 characters and values up to 500 characters.
     */
    metadata: { [key: string]: string };

    /**
     * Name of the counterparty, or null if not recorded.
     */
    name: string | null;

    /**
     * Phone number of the counterparty, or null if not recorded.
     */
    phone: string | null;

    /**
     * Physical address of the counterparty, or null if not recorded.
     */
    physical_address: Payload.PhysicalAddress | null;

    /**
     * Counterparty lifecycle status. Blocking is separate.
     */
    status: 'pending' | 'active' | 'rejected';

    /**
     * Resource type discriminator.
     */
    type: 'counterparty';
  }

  export namespace Payload {
    export interface AbaFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Bank account number.
       */
      account_number: string;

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

    export interface BicFinancialAddress {
      /**
       * Name of the account holder.
       */
      account_holder_name: string;

      /**
       * Local-format bank account number.
       */
      account_number: string;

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
     * Physical address of the counterparty, or null if not recorded.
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
       * Primary street address, or null if not recorded.
       */
      line_1: string | null;

      /**
       * Secondary street address, or null if not recorded.
       */
      line_2: string | null;

      /**
       * Postal or ZIP code, or null if not recorded.
       */
      postal_code: string | null;

      /**
       * State, province, or region, or null if not recorded.
       */
      state: string | null;
    }
  }
}

export interface PayoutTrackingEventCreatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PayoutTrackingEventCreatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'payout_tracking_event.created';
}

export namespace PayoutTrackingEventCreatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the tracking event.
     */
    id: string;

    /**
     * Amount credited to the beneficiary. Set only on a credited event, otherwise
     * null.
     */
    beneficiary_amount: Payload.BeneficiaryAmount | null;

    /**
     * ISO 8601 UTC timestamp when Augustus recorded the event.
     */
    created_at: string;

    /**
     * Fee deducted at this step. Null when none was reported.
     */
    fee: Payload.Fee | null;

    /**
     * Institution that sent the payout in this step. Null when unknown or not reported
     * by the source.
     */
    from_institution: Payload.FromInstitution | null;

    /**
     * Institution holding the payout after this step: the bank that received it, or
     * the bank that reported this status. Null when unknown.
     */
    institution: Payload.Institution | null;

    /**
     * Whether Augustus considers delivery finished. A credit reported by a bank that
     * passes the payout on is a forwarded step and is not terminal. A later event,
     * such as returned, can still follow.
     */
    is_terminal: boolean;

    /**
     * Normalized point in the payout journey. New values may be added.
     */
    milestone:
      | 'initiated'
      | 'submitted'
      | 'sent'
      | 'failed'
      | 'returned'
      | 'accepted'
      | 'settled'
      | 'forwarded'
      | 'credited'
      | 'rejected'
      | 'returning'
      | 'visibility_lost'
      | 'other';

    /**
     * Raw network status. Null when the step has none.
     */
    network_status: Payload.NetworkStatus | null;

    /**
     * ISO 8601 UTC timestamp when the step happened. Null when the source has no
     * timestamp. Can be out of order with sequence.
     */
    occurred_at: string | null;

    /**
     * ID of the payout this event belongs to.
     */
    payout_id: string;

    /**
     * How far Augustus can follow the payout: end_to_end when the rail confirms the
     * beneficiary credit, network when it only confirms settlement. New values may be
     * added.
     */
    scope: 'network' | 'end_to_end';

    /**
     * Gap-free counter per payout, in the order Augustus recorded the events. A gap
     * means you missed a recorded event, such as a dropped webhook. A sequence without
     * gaps does not mean every network step was observed.
     */
    sequence: number;

    /**
     * Where Augustus learned this step: augustus for steps Augustus records itself,
     * swift_gpi for SWIFT gpi statuses, other for any other source. New values may be
     * added.
     */
    source: 'augustus' | 'swift_gpi' | 'other';

    /**
     * Reason for the current state. Null when none applies.
     */
    status_reason: Payload.StatusReason | null;

    /**
     * Resource type discriminator.
     */
    type: 'payout_tracking_event';
  }

  export namespace Payload {
    /**
     * Amount credited to the beneficiary. Set only on a credited event, otherwise
     * null.
     */
    export interface BeneficiaryAmount {
      /**
       * Credited amount as a string decimal (e.g. "100.50").
       */
      amount: string;

      /**
       * ISO 4217 currency code of the credited amount.
       */
      currency: string;
    }

    /**
     * Fee deducted at this step. Null when none was reported.
     */
    export interface Fee {
      /**
       * Fee amount as a string decimal (e.g. "10.00").
       */
      amount: string;

      /**
       * Who bears the charges under the payment charge agreement: debtor (OUR), creditor
       * (BEN), shared (SHA), or other for any other agreement. New values may be added.
       */
      borne_by: 'debtor' | 'creditor' | 'shared' | 'other';

      /**
       * ISO 4217 currency code of the fee.
       */
      currency: string;
    }

    /**
     * Institution that sent the payout in this step. Null when unknown or not reported
     * by the source.
     */
    export interface FromInstitution {
      /**
       * Identifier of the institution, typed by scheme. Null when only its name is
       * known.
       */
      identifier: FromInstitution.Identifier | null;

      /**
       * Name of the institution. Null when unknown.
       */
      name: string | null;
    }

    export namespace FromInstitution {
      /**
       * Identifier of the institution, typed by scheme. Null when only its name is
       * known.
       */
      export interface Identifier {
        /**
         * Identifier scheme. Only bic today.
         */
        type: 'bic';

        /**
         * ISO 9362 Bank Identifier Code, always 11 characters. An 8-character BIC is
         * padded with the XXX head office branch code.
         */
        value: string;
      }
    }

    /**
     * Institution holding the payout after this step: the bank that received it, or
     * the bank that reported this status. Null when unknown.
     */
    export interface Institution {
      /**
       * Identifier of the institution, typed by scheme. Null when only its name is
       * known.
       */
      identifier: Institution.Identifier | null;

      /**
       * Name of the institution. Null when unknown.
       */
      name: string | null;
    }

    export namespace Institution {
      /**
       * Identifier of the institution, typed by scheme. Null when only its name is
       * known.
       */
      export interface Identifier {
        /**
         * Identifier scheme. Only bic today.
         */
        type: 'bic';

        /**
         * ISO 9362 Bank Identifier Code, always 11 characters. An 8-character BIC is
         * padded with the XXX head office branch code.
         */
        value: string;
      }
    }

    /**
     * Raw network status. Null when the step has none.
     */
    export interface NetworkStatus {
      /**
       * Status code reported by the network, such as ACSP, ACSC, ACCC or RJCT.
       */
      code: string;

      /**
       * Reason code for the status, such as G000. Null when the network reports none.
       */
      reason_code: string | null;
    }

    /**
     * Reason for the current state. Null when none applies.
     */
    export interface StatusReason {
      /**
       * Normalized reason code assigned by Augustus. Current codes: `CREDIT_PENDING`
       * (the beneficiary bank reported the credit as pending). New codes may be added.
       */
      code: string;

      /**
       * Explanation of the reason code, written by Augustus.
       */
      description: string;
    }
  }
}

export interface AccountTransferCreatedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountTransferCreatedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_transfer.created';
}

export namespace AccountTransferCreatedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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

  export namespace Payload {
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
}

export interface AccountTransferCompletedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountTransferCompletedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_transfer.completed';
}

export namespace AccountTransferCompletedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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

  export namespace Payload {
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
}

export interface AccountTransferFailedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountTransferFailedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_transfer.failed';
}

export namespace AccountTransferFailedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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

  export namespace Payload {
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
}

export interface AccountTransferReturnedWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: AccountTransferReturnedWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'account_transfer.returned';
}

export namespace AccountTransferReturnedWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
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
    failure: Payload.Failure | null;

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

  export namespace Payload {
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
}

export interface PingTestWebhookEvent {
  /**
   * Unique identifier for the event. Stable across retries.
   */
  id: string;

  /**
   * API version the payload was rendered at. Stable across retries and redeliveries.
   */
  api_version: string;

  /**
   * ISO 8601 UTC timestamp when the event was created.
   */
  date: string;

  /**
   * Full resource snapshot at the time of the event.
   */
  payload: PingTestWebhookEvent.Payload;

  /**
   * Event type in resource.action format.
   */
  type: 'ping.test';
}

export namespace PingTestWebhookEvent {
  /**
   * Full resource snapshot at the time of the event.
   */
  export interface Payload {
    /**
     * Unique identifier of the ping event.
     */
    id: string;

    /**
     * ISO 8601 UTC timestamp when the ping was dispatched.
     */
    dispatched_at: string;

    /**
     * Identifier of the merchant the ping was dispatched for.
     */
    merchant_id: string;

    /**
     * Human-readable notice that this event was generated by the test endpoint and
     * does not reflect any real business activity.
     */
    message: string;

    /**
     * Resource type discriminator.
     */
    type: 'ping';
  }
}

export type UnwrapWebhookEvent =
  | PayoutInitiatedWebhookEvent
  | PayoutSubmittedWebhookEvent
  | PayoutSentWebhookEvent
  | PayoutFailedWebhookEvent
  | PayoutReturnedWebhookEvent
  | ReturnInitiatedWebhookEvent
  | ReturnSubmittedWebhookEvent
  | ReturnSentWebhookEvent
  | ReturnFailedWebhookEvent
  | ReturnReturnedWebhookEvent
  | DepositSettledWebhookEvent
  | ConversionCreatedWebhookEvent
  | ConversionCompletedWebhookEvent
  | ConversionFailedWebhookEvent
  | AccountHolderActiveWebhookEvent
  | AccountHolderClosedWebhookEvent
  | AccountActivatedWebhookEvent
  | AccountUnfrozenWebhookEvent
  | AccountFrozenWebhookEvent
  | AccountClosedWebhookEvent
  | CounterpartyPendingWebhookEvent
  | CounterpartyActiveWebhookEvent
  | CounterpartyRejectedWebhookEvent
  | CounterpartyBlockedWebhookEvent
  | CounterpartyUnblockedWebhookEvent
  | CounterpartyUpdatedWebhookEvent
  | PayoutTrackingEventCreatedWebhookEvent
  | AccountTransferCreatedWebhookEvent
  | AccountTransferCompletedWebhookEvent
  | AccountTransferFailedWebhookEvent
  | AccountTransferReturnedWebhookEvent
  | PingTestWebhookEvent;

export declare namespace Webhooks {
  export {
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
}
