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
let RelatedPost = class RelatedPost {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], RelatedPost.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], RelatedPost.prototype, "post_id", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], RelatedPost.prototype, "related_post_id", void 0);
__decorate([
    Column({ type: 'decimal', precision: 3, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], RelatedPost.prototype, "relevance_score", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], RelatedPost.prototype, "created_at", void 0);
__decorate([
    ManyToOne('Post', 'related_posts', {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], RelatedPost.prototype, "post", void 0);
__decorate([
    ManyToOne(() => Post, {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'related_post_id' }),
    __metadata("design:type", Post)
], RelatedPost.prototype, "related_post", void 0);
RelatedPost = __decorate([
    Entity('related_posts')
], RelatedPost);
export { RelatedPost };
