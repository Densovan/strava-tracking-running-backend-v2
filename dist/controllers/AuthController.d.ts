import { Request, Response } from "express";
export declare class AuthController {
    static login(req: Request, res: Response): Promise<void>;
    static callback(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=AuthController.d.ts.map