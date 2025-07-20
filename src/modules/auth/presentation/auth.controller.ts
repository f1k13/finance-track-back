import { AppController } from "@back/modules/presentation/app.controller";
import { AuthService } from "../domain/auth.service";
import { ICtx } from "@back/utils/bind-controller";
import { authDtoSchema } from "../model/auth.model";
import { EModule } from "@back/enums/module.enum";

export class AuthController extends AppController {
	authService: AuthService;

	constructor(authService: AuthService) {
		super();
		this.authService = authService
	}
	public async signUp(ctx: ICtx) {
		try {
			const data = this.validateZod(authDtoSchema,ctx.req.body);
			const user = await this.authService.signUp(data);
			this.handlerSuccess({
				method: 'authController.signUp',
				module: EModule.AUTH,
				text: 'sign-up success',
				userId: user.user.id
			})
			ctx.reply.status(200).send(user)
		} catch (error) {
			await this.handlerError({
				error,
				reply: ctx.reply,
				method: "authController.signUp",
				module: EModule.AUTH
			})	
		}
	}
	public async signIn(ctx: ICtx) {
		
	}
}