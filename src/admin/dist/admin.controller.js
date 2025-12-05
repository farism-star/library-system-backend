"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
exports.__esModule = true;
exports.AdminController = void 0;
// src/admin/admin.controller.ts
var common_1 = require("@nestjs/common");
var AdminController = /** @class */ (function () {
    function AdminController(adminService) {
        this.adminService = adminService;
    }
    // Users
    AdminController.prototype.createUser = function (dto) {
        return this.adminService.createUser(dto);
    };
    AdminController.prototype.getUsers = function () {
        return this.adminService.getUsers();
    };
    AdminController.prototype.getUser = function (id) {
        return this.adminService.getUser(id);
    };
    AdminController.prototype.updateUser = function (id, dto) {
        return this.adminService.updateUser(id, dto);
    };
    AdminController.prototype.deleteUser = function (id) {
        return this.adminService.deleteUser(id);
    };
    // Books
    AdminController.prototype.createBook = function (dto) {
        return this.adminService.createBook(dto);
    };
    AdminController.prototype.getBooks = function () {
        return this.adminService.getBooks();
    };
    AdminController.prototype.getBook = function (id) {
        return this.adminService.getBook(id);
    };
    AdminController.prototype.deleteBook = function (id) {
        return this.adminService.deleteBook(id);
    };
    __decorate([
        common_1.Post('users'),
        __param(0, common_1.Body())
    ], AdminController.prototype, "createUser");
    __decorate([
        common_1.Get('users')
    ], AdminController.prototype, "getUsers");
    __decorate([
        common_1.Get('users/:id'),
        __param(0, common_1.Param('id'))
    ], AdminController.prototype, "getUser");
    __decorate([
        common_1.Put('users/:id'),
        __param(0, common_1.Param('id')), __param(1, common_1.Body())
    ], AdminController.prototype, "updateUser");
    __decorate([
        common_1.Delete('users/:id'),
        __param(0, common_1.Param('id'))
    ], AdminController.prototype, "deleteUser");
    __decorate([
        common_1.Post('books'),
        __param(0, common_1.Body())
    ], AdminController.prototype, "createBook");
    __decorate([
        common_1.Get('books')
    ], AdminController.prototype, "getBooks");
    __decorate([
        common_1.Get('books/:id'),
        __param(0, common_1.Param('id'))
    ], AdminController.prototype, "getBook");
    __decorate([
        common_1.Delete('books/:id'),
        __param(0, common_1.Param('id'))
    ], AdminController.prototype, "deleteBook");
    AdminController = __decorate([
        common_1.Controller('admin')
    ], AdminController);
    return AdminController;
}());
exports.AdminController = AdminController;
