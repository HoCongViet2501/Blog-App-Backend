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
import { User } from './UserEntity.js';
import { Post } from './Post.js';
let Media = class Media {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Media.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Media.prototype, "file_url", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Media.prototype, "file_name", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Media.prototype, "file_type", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Media.prototype, "file_size_bytes", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], Media.prototype, "alt_text", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Media.prototype, "caption", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Media.prototype, "uploaded_by_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], Media.prototype, "post_id", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Media.prototype, "created_at", void 0);
__decorate([
    ManyToOne('User', 'media', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'uploaded_by_id' }),
    __metadata("design:type", User)
], Media.prototype, "uploaded_by", void 0);
__decorate([
    ManyToOne(() => Post, {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'post_id' }),
    __metadata("design:type", Post)
], Media.prototype, "post", void 0);
Media = __decorate([
    Entity('media')
], Media);
export { Media };
