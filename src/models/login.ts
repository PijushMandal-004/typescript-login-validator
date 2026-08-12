export interface Login {
    username: string;
    email: string;
    password: string;

}
export enum Result {
    PASS = "PASS",
    FAIL = "FAIL",
    // message : string
}
export interface validationResult {        //validationResult
    result: String;
    message: String;
};

