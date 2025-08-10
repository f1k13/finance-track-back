import { UserRepository } from "../infrastructure/user.repository";
import * as jwt from "jsonwebtoken";
import {
  TGetUserById,
  TInitAuthDto,
  TUserDto,
  TUserProfileDto,
} from "../model/user.model";
import { envConfig } from "@back/env";
export class UserService {
  userRepository: UserRepository;
  private secretKey: string;
  constructor(userRepo: UserRepository) {
    this.userRepository = userRepo;
    this.secretKey = envConfig.SECRET_KEY;
  }
  public async getUserById(dto: TGetUserById) {
    return await this.userRepository.getUserById(dto.userId);
  }
  public async updateProfile(dto: TUserProfileDto) {
    await this.userRepository.updateUserProfileByUserId(dto);
    const user = await this.userRepository.getUserById(dto.userId);

    return {
      user,
    };
  }
  public async getAllInterests() {
    return await this.userRepository.getAllInterests();
  }
  public async initAuth(dto: TInitAuthDto) {
    const existUser = await this.userRepository.getUserByEmail(dto.email);
    const authCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existUser) {
      const user = await this.userRepository.updateAuthCode(
        authCode,
        existUser.id
      );
      return {
        user,
      };
    } else {
      const user = await this.userRepository.createUser({
        email: dto.email,
        authCode,
      });
      await this.userRepository.createUserProfile({
        userId: user.id,
      });
      return {
        user,
      };
    }
  }
  public async auth(dto: TUserDto) {
    const user = await this.userRepository.getUserByEmail(dto.email);
    if (!user) {
      throw new Error("Пользователь не найден");
    }
    if (user.authCode !== dto.authCode) {
      throw new Error("Неправильный код");
    }
    const token = this.generateAccessToken(user.id);

    return {
      user,
      token,
    };
  }
  private generateAccessToken(id: string) {
    const token = jwt.sign({ id }, this.secretKey, {
      expiresIn: "7d",
    });

    return token;
  }
}
