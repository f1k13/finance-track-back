import {
  initAuthSchema,
  userDtoSchema,
  userProfileSchema,
} from "../model/user.model";
import { UserService } from "../domain/user.service";
import camelcaseKeys from "camelcase-keys";
import { EModule } from "@back/enums/module.enum";
import { AppController } from "@back/modules/presentation/app.controller";
import { ICtx } from "@back/utils/bind-controller";
export class UserController extends AppController {
  userService: UserService;
  constructor(userService: UserService) {
    super();
    this.userService = userService;
  }
  public async getMe(ctx: ICtx) {
    try {
      const userId = ctx.req.user.userId;
      const user = await this.userService.getUserById({ userId });
      this.handlerSuccess({
        module: EModule.USER,
        method: "userController.getMe",
        text: "getMe success",
        userId,
      });
      ctx.reply.status(200).send(user);
    } catch (error) {
      await this.handlerError({
        module: EModule.USER,
        method: "userController.getMe",
        error,
        reply: ctx.reply,
        userId: ctx.req.user.userId,
      });
    }
  }
  public async profileUpdate(ctx: ICtx) {
    try {
      const userId = ctx.req.user.userId;
      const payload = {
        ...(ctx.req.body as Object),
        userId,
      };
      const data = this.validateZod(userProfileSchema, payload);
      const user = await this.userService.updateProfile(data);
      this.handlerSuccess({
        module: EModule.USER,
        method: "userController.profileUpdate",
        text: "profileUpdate success",
        userId,
      });
      ctx.reply.status(200).send(user);
    } catch (error) {
      await this.handlerError({
        module: EModule.USER,
        method: "userController.profileUpdate",
        error,
        reply: ctx.reply,
        userId: ctx.req.user.userId,
      });
    }
  }
  public async getAllInterests(ctx: ICtx) {
    try {
      const userId = ctx.req.user.userId;
      const data = await this.userService.getAllInterests();
      this.handlerSuccess({
        module: EModule.USER,
        method: "userController.profileUpdate",
        text: "profileUpdate success",
        userId,
      });
      ctx.reply.status(200).send(data);
    } catch (error) {
      await this.handlerError({
        module: EModule.USER,
        method: "userController.getAllInterests",
        error,
        reply: ctx.reply,
        userId: ctx.req.user.userId,
      });
    }
  }
  public async initAuth(ctx: ICtx) {
    try {
      const data = this.validateZod(initAuthSchema, ctx.req.body);
      const user = await this.userService.initAuth(data);
      this.handlerSuccess({
        module: EModule.USER,
        method: "userController.initAuth",
        text: "initAuth success",
        userId: user.user.id,
      });
      ctx.reply.status(200).send(user);
    } catch (error) {
      await this.handlerError({
        module: EModule.USER,
        method: "userController.initAuth",
        error,
        reply: ctx.reply,
        userId: "",
      });
    }
  }
  public async auth(ctx: ICtx) {
    try {
      const data = this.validateZod(userDtoSchema, ctx.req.body);
      const user = await this.userService.auth(data);
      this.handlerSuccess({
        module: EModule.USER,
        method: "userController.auth",
        text: "auth success",
        userId: user.user.id,
      });
      ctx.reply.status(200).send(user);
    } catch (error) {
      await this.handlerError({
        module: EModule.USER,
        method: "userController.auth",
        error,
        reply: ctx.reply,
      });
    }
  }
}
