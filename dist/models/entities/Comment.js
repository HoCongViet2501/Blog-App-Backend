var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Post } from './Post.js';
import { User } from './UserEntity.js';
let Comment = class Comment {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Comment.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Comment.prototype, "post_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "user_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Comment.prototype, "parent_comment_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Comment.prototype, "author_name", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Comment.prototype, "author_email", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], Comment.prototype, "content", void 0);
__decorate([
    Column({ type: 'enum', enum: ['pending', 'approved', 'spam', 'deleted'], default: 'pending' }),
    __metadata("design:type", String)
], Comment.prototype, "status", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Comment.prototype, "ip_address", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Comment.prototype, "user_agent", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Comment.prototype, "is_author_reply", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Comment.prototype, "created_at", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Comment.prototype, "updated_at", void 0);
__decorate([
    ManyToOne('Post', 'comments', {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], Comment.prototype, "post", void 0);
__decorate([
    ManyToOne('User', 'comments', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'user_id' }),
    __metadata("design:type", User)
], Comment.prototype, "user", void 0);
__decorate([
    ManyToOne('Comment', 'replies', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'parent_comment_id' }),
    __metadata("design:type", Comment)
], Comment.prototype, "parent", void 0);
__decorate([
    OneToMany('Comment', 'parent', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Comment.prototype, "replies", void 0);
Comment = __decorate([
    Entity('comments')
], Comment);
export { Comment };
