import 'reflect-metadata';
import { Body, Get, Path, Post, Route, Tags } from 'tsoa';
import { instanceToPlain } from 'class-transformer';
import { UserService } from '../services/user.service.js';
import { CreateUserDTO } from '../models/dto/UserDTO.js';

@Route('users')
@Tags('Users')
export class UserController {
  private readonly userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  @Post('/')
  public async createUser(@Body() dto: CreateUserDTO) {
    const user = await this.userService.createUser(dto);
    return instanceToPlain(user);
  }

  @Get('/')
  public async getAllUsers() {
    const users = await this.userService.findAllUsers();
    return instanceToPlain(users);
  }

  @Get('/:id')
  public async getUserById(@Path() id: number) {
    const user = await this.userService.findUserById(id);
    return instanceToPlain(user);
  }
}