import { TransactionStatus } from "./transaction-status";

export interface TransactionLog {
    id : string;
    toAccountid : number;
    fromAccountid : number;
    amount: number;
    status: TransactionStatus;
    failureReason : string;
    idempotencyKey : string;
    createdOn: Date;
    toName: string;
    fromName: string;
}
