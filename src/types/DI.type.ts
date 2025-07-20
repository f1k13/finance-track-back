import { AuthRoutes } from "@back/modules/auth/presentation/auth.routes";
import { UserRepository } from "@back/modules/user/infrastructure/user.repository";
import { UserRoutes } from "@back/modules/user/presentation/user.routes";

export interface IDIRegister {
  user: UserRoutes;
  auth: AuthRoutes;
  userRepo: UserRepository
}
