import 'reflect-metadata';
import { Body, Get, Path, Post, Route, Tags } from 'tsoa';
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
    return this.userService.createUser(dto);
  }
}