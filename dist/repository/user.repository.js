import { User } from "../models/entities/index.js";
import { AppDataSource } from "../config/database.js";
export class UserRepository {
    constructor() {
        this.repo = AppDataSource.getRepository(User);
    }
    async createUser(userData) {
        const user = this.repo.create(userData);
        return await this.repo.save(user);
    }
    async findAllUsers() {
        return await this.repo.find();
    }
    async findUserById(id) {
        return await this.repo.findOneBy({ id });
    }
}
