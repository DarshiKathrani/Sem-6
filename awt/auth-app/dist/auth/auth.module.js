"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const jwt_1 = require("@nestjs/jwt");
const auth_controller_1 = require("./auth.controller");
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const database_service_1 = require("../database.service");
const admin_guard_1 = require("./admin.guard");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            jwt_1.JwtModule.register({
                global: true,
                secret: '4d51a4deae0072bef69f52c4624fb8bafa409c226b859e3dad78cf1d2d89c688eb0bcb42bdb0c694e77b768948f19e5a4257b222ba13d7f5528052abbe8274fc',
                signOptions: { expiresIn: '1h' }
            })
        ],
        controllers: [auth_controller_1.AuthContoller],
        providers: [auth_service_1.AuthService, database_service_1.DatabaseService, admin_guard_1.AdminGuard]
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map