import { Repository } from "typeorm";
import { User, CreateUserDTO } from "../models/entities/index.js";
import { AppDataSource } from "../config/database.js";

export class UserRepository {
    private repo: Repository<User>;

    constructor() {
        this.repo = AppDataSource.getRepository(User);
    }

    async createUser(userData: CreateUserDTO): Promise<User> {
        const user = this.repo.create(userData);
        return await this.repo.save(user);
    }

    async findAllUsers(): Promise<User[]> {
        return await this.repo.find();
    }

    async findUserById(id: number): Promise<User | null> {
        return await this.repo.findOneBy({ id });
    }

    async findUserByEmail(email: string): Promise<User | null> {
        return await this.repo.findOneBy({ email });
    }

    async findUserByUsername(username: string): Promise<User | null> {
        return await this.repo.findOneBy({ username });
    }

    async updateUser(id: number, updateData: Partial<CreateUserDTO>): Promise<User | null> {
        await this.repo.update(id, updateData);
        return await this.findUserById(id);
    }
}