import { TransactionStatus } from "./transaction-status";
 
export interface TransactionLog {
    id:String,
	fromAccountid:number,
	toAccountid:number,
    amount:number,
	status:TransactionStatus;
	failureReason:String;
	idempotencyKey:String;
	createdOn:Date;
}