// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AccountProgramsAPI from './account-programs';
import {
  AccountProgramCloseParams,
  AccountProgramCloseResponse,
  AccountProgramCreateParams,
  AccountProgramCreateResponse,
  AccountProgramDrainParams,
  AccountProgramDrainResponse,
  AccountProgramFreezeResponse,
  AccountProgramUnfreezeResponse,
  AccountPrograms,
} from './account-programs';
import * as AccountTransfersAPI from './account-transfers';
import {
  AccountTransferContinueResponse,
  AccountTransferFailResponse,
  AccountTransfers,
} from './account-transfers';
import * as AccountsAPI from './accounts';
import {
  AccountCloseParams,
  AccountCloseResponse,
  AccountCreateParams,
  AccountCreateResponse,
  AccountDrainParams,
  AccountDrainResponse,
  AccountFreezeResponse,
  AccountUnfreezeResponse,
  Accounts,
} from './accounts';
import * as ConversionsAPI from './conversions';
import { ConversionContinueResponse, ConversionFailResponse, Conversions } from './conversions';
import * as CounterpartiesAPI from './counterparties';
import { Counterparties, CounterpartyRejectResponse } from './counterparties';
import * as DepositsAPI from './deposits';
import { DepositCreateParams, DepositCreateResponse, Deposits } from './deposits';
import * as PayoutsAPI from './payouts';
import {
  PayoutRejectParams,
  PayoutRejectResponse,
  PayoutReturnParams,
  PayoutReturnResponse,
  PayoutSendResponse,
  Payouts,
} from './payouts';
import * as ReturnsAPI from './returns';
import {
  ReturnRejectParams,
  ReturnRejectResponse,
  ReturnReturnParams,
  ReturnReturnResponse,
  ReturnSendResponse,
  Returns,
} from './returns';

export class Simulations extends APIResource {
  deposits: DepositsAPI.Deposits = new DepositsAPI.Deposits(this._client);
  conversions: ConversionsAPI.Conversions = new ConversionsAPI.Conversions(this._client);
  accountTransfers: AccountTransfersAPI.AccountTransfers = new AccountTransfersAPI.AccountTransfers(
    this._client,
  );
  counterparties: CounterpartiesAPI.Counterparties = new CounterpartiesAPI.Counterparties(this._client);
  payouts: PayoutsAPI.Payouts = new PayoutsAPI.Payouts(this._client);
  returns: ReturnsAPI.Returns = new ReturnsAPI.Returns(this._client);
  accountPrograms: AccountProgramsAPI.AccountPrograms = new AccountProgramsAPI.AccountPrograms(this._client);
  accounts: AccountsAPI.Accounts = new AccountsAPI.Accounts(this._client);
}

Simulations.Deposits = Deposits;
Simulations.Conversions = Conversions;
Simulations.AccountTransfers = AccountTransfers;
Simulations.Counterparties = Counterparties;
Simulations.Payouts = Payouts;
Simulations.Returns = Returns;
Simulations.AccountPrograms = AccountPrograms;
Simulations.Accounts = Accounts;

export declare namespace Simulations {
  export {
    Deposits as Deposits,
    type DepositCreateResponse as DepositCreateResponse,
    type DepositCreateParams as DepositCreateParams,
  };

  export {
    Conversions as Conversions,
    type ConversionContinueResponse as ConversionContinueResponse,
    type ConversionFailResponse as ConversionFailResponse,
  };

  export {
    AccountTransfers as AccountTransfers,
    type AccountTransferContinueResponse as AccountTransferContinueResponse,
    type AccountTransferFailResponse as AccountTransferFailResponse,
  };

  export { Counterparties as Counterparties, type CounterpartyRejectResponse as CounterpartyRejectResponse };

  export {
    Payouts as Payouts,
    type PayoutRejectResponse as PayoutRejectResponse,
    type PayoutReturnResponse as PayoutReturnResponse,
    type PayoutSendResponse as PayoutSendResponse,
    type PayoutRejectParams as PayoutRejectParams,
    type PayoutReturnParams as PayoutReturnParams,
  };

  export {
    Returns as Returns,
    type ReturnRejectResponse as ReturnRejectResponse,
    type ReturnReturnResponse as ReturnReturnResponse,
    type ReturnSendResponse as ReturnSendResponse,
    type ReturnRejectParams as ReturnRejectParams,
    type ReturnReturnParams as ReturnReturnParams,
  };

  export {
    AccountPrograms as AccountPrograms,
    type AccountProgramCreateResponse as AccountProgramCreateResponse,
    type AccountProgramCloseResponse as AccountProgramCloseResponse,
    type AccountProgramDrainResponse as AccountProgramDrainResponse,
    type AccountProgramFreezeResponse as AccountProgramFreezeResponse,
    type AccountProgramUnfreezeResponse as AccountProgramUnfreezeResponse,
    type AccountProgramCreateParams as AccountProgramCreateParams,
    type AccountProgramCloseParams as AccountProgramCloseParams,
    type AccountProgramDrainParams as AccountProgramDrainParams,
  };

  export {
    Accounts as Accounts,
    type AccountCreateResponse as AccountCreateResponse,
    type AccountCloseResponse as AccountCloseResponse,
    type AccountDrainResponse as AccountDrainResponse,
    type AccountFreezeResponse as AccountFreezeResponse,
    type AccountUnfreezeResponse as AccountUnfreezeResponse,
    type AccountCreateParams as AccountCreateParams,
    type AccountCloseParams as AccountCloseParams,
    type AccountDrainParams as AccountDrainParams,
  };
}
