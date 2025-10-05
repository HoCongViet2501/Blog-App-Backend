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
import { User } from './UserEntity.js';
import { Category } from './Category.js';
let Post = class Post {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Post.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Post.prototype, "title", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], Post.prototype, "slug", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "excerpt", void 0);
__decorate([
    Column({ type: 'text' }),
    __metadata("design:type", String)
], Post.prototype, "content", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "featured_image_url", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Post.prototype, "author_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Post.prototype, "category_id", void 0);
__decorate([
    Column({ type: 'enum', enum: ['article', 'news', 'tutorial'], default: 'article' }),
    __metadata("design:type", String)
], Post.prototype, "post_type", void 0);
__decorate([
    Column({ type: 'enum', enum: ['draft', 'published', 'archived'], default: 'draft' }),
    __metadata("design:type", String)
], Post.prototype, "status", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], Post.prototype, "is_featured", void 0);
__decorate([
    Column({ default: true }),
    __metadata("design:type", Boolean)
], Post.prototype, "is_comments_enabled", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "view_count", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Post.prototype, "reading_time_minutes", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "meta_title", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "meta_description", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Post.prototype, "meta_keywords", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Date)
], Post.prototype, "published_at", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Post.prototype, "created_at", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Post.prototype, "updated_at", void 0);
__decorate([
    ManyToOne('User', 'posts', {
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'author_id' }),
    __metadata("design:type", User)
], Post.prototype, "author", void 0);
__decorate([
    ManyToOne('Category', 'posts', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'category_id' }),
    __metadata("design:type", Category)
], Post.prototype, "category", void 0);
__decorate([
    OneToMany('Comment', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "comments", void 0);
__decorate([
    OneToMany('PostTag', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "post_tags", void 0);
__decorate([
    OneToMany('PostReaction', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "reactions", void 0);
__decorate([
    OneToMany('PageView', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "page_views", void 0);
__decorate([
    OneToMany('RelatedPost', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "related_posts", void 0);
__decorate([
    OneToMany('PostRevision', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "revisions", void 0);
__decorate([
    OneToMany('SocialShare', 'post', {
        createForeignKeyConstraints: false,
    }),
    __metadata("design:type", Array)
], Post.prototype, "social_shares", void 0);
Post = __decorate([
    Entity('posts')
], Post);
export { Post };
