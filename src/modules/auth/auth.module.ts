import { DIContainer } from "@back/di";
import { EModule } from "@back/enums/module.enum";
import { FastifyInstance } from "fastify";
import { AuthService } from "./domain/auth.service";
import { AuthController } from "./presentation/auth.controller";
import { AuthRoutes } from "./presentation/auth.routes";

export class AuthModule {
	static register(container: DIContainer, app: FastifyInstance) {
		const userRepo = container.get(EModule.USER_REPO);
		const authService = new AuthService(userRepo);
		const authController = new AuthController(authService);
		const authRoutes = new AuthRoutes(app, authController);
		container.register(EModule.AUTH, authRoutes)
	}
}