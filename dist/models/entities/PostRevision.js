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
let PostRevision = class PostRevision {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], PostRevision.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], PostRevision.prototype, "post_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], PostRevision.prototype, "title", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], PostRevision.prototype, "content", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], PostRevision.prototype, "excerpt", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], PostRevision.prototype, "revised_by_id", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], PostRevision.prototype, "revision_note", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], PostRevision.prototype, "created_at", void 0);
__decorate([
    ManyToOne('Post', 'revisions', {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], PostRevision.prototype, "post", void 0);
__decorate([
    ManyToOne(() => User, {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'revised_by_id' }),
    __metadata("design:type", User)
], PostRevision.prototype, "revised_by", void 0);
PostRevision = __decorate([
    Entity('post_revisions')
], PostRevision);
export { PostRevision };
