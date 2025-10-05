import { Repository } from "typeorm";
import { User, CreateUserDTO } from "../models/entities/index.js";
import { AppDataSource } from "../config/database.js";

export class UserRepository {
    private repo: Repository<User>;

    constructor() {
        this.repo = AppDataSource.getRepository(User);
    }

    async createUser(userData: CreateUserDTO): Promise<CreateUserDTO> {
        const user = this.repo.create(userData);
        return await this.repo.save(user);
    }

    async findAllUsers(): Promise<User[]> {
        return await this.repo.find();
    }

    async findUserById(id: number): Promise<User> {
        return await this.repo.findOneBy({ id });
    }
}