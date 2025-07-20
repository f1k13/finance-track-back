import { UserRepository } from "@back/modules/user/infrastructure/user.repository";
import { TAuthDto } from "../model/auth.model";
import { envConfig } from "@back/env";
import jwt from "jsonwebtoken";
import bcrypt from 'bcryptjs'
export class AuthService {
	userRepository: UserRepository;
	private secretKey: string;
	constructor(userRepo: UserRepository) {
		this.userRepository = userRepo;
		this.secretKey = envConfig.SECRET_KEY;
	}	

	public async signUp(dto: TAuthDto) {
		const userEmail = await this.userRepository.getUserByEmail(dto.email);
		if(userEmail) {
			throw new Error("Пользователь с такой почтой существует")
		}
		if(!!dto.phoneNumber) {
			const userPhone = await this.userRepository.getUserByPhoneNumber(dto.phoneNumber);
			if(userPhone) {
				throw new Error("Пользователь с таким номером уже существует")
			}
		}
		const password = await bcrypt.hash(dto.password, 10);
		const user = await this.userRepository.createUser({
			...dto,
			password
		});
		await this.userRepository.createUserProfile({
			userId: user.id
		})
		const accessToken = this.generateAccessToken(user.id);
		console.log(user, 'user')
		return {
			user,
			accessToken
		}
	}
	public async signIn(dto: TAuthDto) {
		const user = await this.userRepository.getUserByEmail(dto.email);
		if(!user) {
			throw new Error("Пользователя не существует")
		}
		const validatePassword = await bcrypt.compare(dto.password, user.password);
		if(!validatePassword) {
			throw new Error("Пароль не правильный")
		}

		const token = this.generateAccessToken(user.id);

		return {
			user,
			token
		}
	}
	private generateAccessToken(id: string) {
		const token = jwt.sign({ id }, this.secretKey, {
			expiresIn: "7d",
		});

		return token;
	}
}