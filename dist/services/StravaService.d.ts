export declare class StravaService {
    private static clientId;
    private static clientSecret;
    static getAuthUrl(redirectUri: string): string;
    static exchangeToken(code: string): Promise<any>;
    static refreshToken(refreshToken: string): Promise<any>;
    static getActivities(accessToken: string, before?: number, after?: number): Promise<any>;
}
//# sourceMappingURL=StravaService.d.ts.map