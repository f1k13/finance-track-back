import { UserController } from "./presentation/user.controller";
import { UserRepository } from "./infrastructure/user.repository";
import { UserService } from "./domain/user.service";
import { FastifyInstance } from "fastify";
import { UserRoutes } from "./presentation/user.routes";
import { EModule } from "@back/enums/module.enum";
import { DIContainer } from "@back/di";

export class UserModule {
  static register(container: DIContainer, app: FastifyInstance) {
    const userRepository = new UserRepository();
    container.register(EModule.USER_REPO, userRepository)
    const userService = new UserService(userRepository);
    const userController = new UserController(userService);
    const userRoutes = new UserRoutes(app, userController);
    container.register(EModule.USER, userRoutes);
  }
}
