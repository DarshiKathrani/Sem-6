import { AuthService } from './auth.service';
import type { Response } from "express";
export declare class AuthContoller {
    private authService;
    constructor(authService: AuthService);
    login(body: any, res: Response): Promise<{
        message: string;
    }>;
    register(body: any): Promise<{
        message: string;
    }>;
    createStaff(body: any): Promise<{
        message: string;
    }>;
}
