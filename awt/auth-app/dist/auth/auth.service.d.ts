import { JwtService } from "@nestjs/jwt";
import { DatabaseService } from "src/database.service";
export declare class AuthService {
    private db;
    private jwtService;
    constructor(db: DatabaseService, jwtService: JwtService);
    register(name: string, email: string, password: string, role: string): Promise<{
        message: string;
    }>;
    login(email: string, password: string): Promise<{
        token: string;
    }>;
    createStaffWithUser(data: {
        name: string;
        email: string;
        password: string;
        role: 'staff' | 'meeting_convener';
        mobile?: string;
        remarks?: string;
    }): Promise<{
        message: string;
    }>;
}
