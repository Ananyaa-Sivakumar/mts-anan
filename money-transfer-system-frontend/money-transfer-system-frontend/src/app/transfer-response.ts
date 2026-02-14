import { AccountStatus } from "./account-status";

export interface TransferResponse {
    transactionId: string,
    status: AccountStatus,
    message: string,
    debitedFrom: number,
    creditedTo: number,
    amount: number
}
