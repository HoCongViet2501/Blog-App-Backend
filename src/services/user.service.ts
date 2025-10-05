import { CreateUserDTO, User } from "../models/entities/index.js";
import { UserRepository } from "../repository/user.repository.js";
import bcrypt from "bcrypt";

export class UserService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async createUser(userData: CreateUserDTO): Promise<CreateUserDTO> {
        const hashedPassword = await bcrypt.hash(userData.password_hash, 10);
        userData.password_hash = hashedPassword;

        return await this.userRepository.createUser(userData);
    }
    
    async findAllUsers(): Promise<User[]> {
        return await this.userRepository.findAllUsers();
    }

    async findUserById(id: number): Promise<User> {
        return await this.userRepository.findUserById(id);
    }
}