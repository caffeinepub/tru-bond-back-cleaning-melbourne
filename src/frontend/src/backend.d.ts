import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Enquiry {
    id: bigint;
    serviceType: ServiceType;
    name: string;
    email: string;
    suburb: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface NewEnquiry {
    serviceType: ServiceType;
    name: string;
    email: string;
    suburb: string;
    message: string;
    phone: string;
}
export enum ServiceType {
    bondCleaning = "bondCleaning",
    houseCleaning = "houseCleaning",
    carpetCleaning = "carpetCleaning",
    endOfLeaseCleaning = "endOfLeaseCleaning"
}
export interface backendInterface {
    getAllEntries(): Promise<Array<Enquiry>>;
    submit(newEnquiry: NewEnquiry): Promise<void>;
}
