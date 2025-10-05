import { UserRepository } from "../repository/user.repository.js";
import bcrypt from "bcrypt";
export class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }
    async createUser(userData) {
        const hashedPassword = await bcrypt.hash(userData.password_hash, 10);
        userData.password_hash = hashedPassword;
        return await this.userRepository.createUser(userData);
    }
    async findAllUsers() {
        return await this.userRepository.findAllUsers();
    }
    async findUserById(id) {
        return await this.userRepository.findUserById(id);
    }
}
