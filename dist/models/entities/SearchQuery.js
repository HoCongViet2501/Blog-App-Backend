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
let SearchQuery = class SearchQuery {
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], SearchQuery.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], SearchQuery.prototype, "query_text", void 0);
__decorate([
    Column({ default: 0 }),
    __metadata("design:type", Number)
], SearchQuery.prototype, "results_count", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", Number)
], SearchQuery.prototype, "user_id", void 0);
__decorate([
    Column({ nullable: true }),
    __metadata("design:type", String)
], SearchQuery.prototype, "ip_address", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], SearchQuery.prototype, "created_at", void 0);
__decorate([
    ManyToOne('User', 'search_queries', {
        nullable: true,
        createForeignKeyConstraints: false,
    }),
    JoinColumn({ name: 'user_id' }),
    __metadata("design:type", User)
], SearchQuery.prototype, "user", void 0);
SearchQuery = __decorate([
    Entity('search_queries')
], SearchQuery);
export { SearchQuery };
