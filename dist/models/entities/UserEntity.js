var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
let User = class User {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], User.prototype, "password_hash", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "full_name", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "bio", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "avatar_url", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "website_url", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], User.prototype, "is_active", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], User.prototype, "is_admin", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], User.prototype, "created_at", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], User.prototype, "updated_at", void 0);
__decorate([
    OneToMany('Post', 'author', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "posts", void 0);
__decorate([
    OneToMany('Comment', 'user', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "comments", void 0);
__decorate([
    OneToMany('Media', 'uploaded_by', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "media", void 0);
__decorate([
    OneToMany('PostReaction', 'user', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "reactions", void 0);
__decorate([
    OneToMany('PageView', 'user', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "page_views", void 0);
__decorate([
    OneToMany('SearchQuery', 'user', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], User.prototype, "search_queries", void 0);
User = __decorate([
    Entity('users')
], User);
export { User };
