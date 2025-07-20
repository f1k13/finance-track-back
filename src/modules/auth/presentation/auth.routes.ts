import { AppRoutes } from "@back/modules/presentation/app.routes";
import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { AuthController } from "./auth.controller";

export class AuthRoutes extends AppRoutes {
	app: FastifyInstance;
	authController: AuthController;

	constructor(app: FastifyInstance, authController: AuthController) {
		super();
		this.app = app;
		this.authController = authController
	}
	public register() {
		const bind = this.bindController(this.authController);
		return async (router: FastifyInstance, _opts: FastifyPluginOptions) => {
			router.post("/auth/sign-up", bind('signUp'));
			router.post("/auth/sign-in", bind("signIn"))
		}
	}
}