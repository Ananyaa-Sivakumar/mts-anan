import { AccountStatus } from "./account-status";
 
export interface Account {
    id: number;
    holderName: string;
    balance: number;
    version: number;
    lastUpdated: Date;
    status: AccountStatus;
}