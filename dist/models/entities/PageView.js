var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';
let PageView = class PageView {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], PageView.prototype, "id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], PageView.prototype, "post_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "page_url", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "referrer_url", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], PageView.prototype, "user_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "ip_address", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "user_agent", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "session_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PageView.prototype, "country_code", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], PageView.prototype, "created_at", void 0);
__decorate([
    ManyToOne('Post', 'page_views', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], PageView.prototype, "post", void 0);
__decorate([
    ManyToOne('User', 'page_views', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'user_id' }),
    __metadata("design:type", User)
], PageView.prototype, "user", void 0);
PageView = __decorate([
    Entity('page_views')
], PageView);
export { PageView };
