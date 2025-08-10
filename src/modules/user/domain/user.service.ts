import { UserRepository } from "../infrastructure/user.repository";
import * as jwt from "jsonwebtoken";
import { TGetUserById, TInitAuthDto, TUserProfileDto } from "../model/user.model";
export class UserService {
  userRepository: UserRepository;
  constructor(userRepo: UserRepository) {
    this.userRepository = userRepo;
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

    if(existUser) {
      await this.userRepository.updateAuthCode(authCode, existUser.id)
    } else {
      await this.userRepository.createUser({
        email: dto.email,
        authCode
      })
    }

  }
}
