"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const database_service_1 = require("../database.service");
let AuthService = class AuthService {
    db;
    jwtService;
    constructor(db, jwtService) {
        this.db = db;
        this.jwtService = jwtService;
    }
    async register(name, email, password, role) {
        const existing = await this.db.query('SELECT user_id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            throw new common_1.BadRequestException('Email already exists');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await this.db.query(`INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, ?)`, [name, email, hashedPassword, role]);
        return { message: 'User registered successfully' };
    }
    async login(email, password) {
        const users = await this.db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            throw new common_1.UnauthorizedException('Invalid email');
        }
        const user = users[0];
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            throw new common_1.UnauthorizedException('Invalid password');
        }
        const payload = {
            user_id: user.user_id,
            role: user.role
        };
        const token = this.jwtService.sign(payload);
        return { token };
    }
    async createStaffWithUser(data) {
        const { name, email, password, role, mobile, remarks } = data;
        const existing = await this.db.query('SELECT user_id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            throw new common_1.BadRequestException('Email already exists');
        }
        await this.db.query('START TRANSACTION', []);
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const userResult = await this.db.query(`INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, ?)`, [name, email, hashedPassword, role]);
            const userId = userResult.insertId;
            await this.db.query(`INSERT INTO Staff (StaffName, MobileNo, EmailAddress, Remarks, user_id)
       VALUES (?, ?, ?, ?, ?)`, [name, mobile || null, email, remarks || null, userId]);
            await this.db.query('COMMIT', []);
            return { message: 'Staff and user created successfully' };
        }
        catch (err) {
            await this.db.query('ROLLBACK', []);
            throw err;
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map