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
let PostReaction = class PostReaction {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], PostReaction.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], PostReaction.prototype, "post_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], PostReaction.prototype, "user_id", void 0);
__decorate([
    Column({ type: 'enum', enum: ['like', 'love', 'insightful'], default: 'like' }),
    __metadata("design:type", String)
], PostReaction.prototype, "reaction_type", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PostReaction.prototype, "ip_address", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], PostReaction.prototype, "created_at", void 0);
__decorate([
    ManyToOne('Post', 'reactions', {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], PostReaction.prototype, "post", void 0);
__decorate([
    ManyToOne('User', 'reactions', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'user_id' }),
    __metadata("design:type", User)
], PostReaction.prototype, "user", void 0);
PostReaction = __decorate([
    Entity('post_reactions')
], PostReaction);
export { PostReaction };
