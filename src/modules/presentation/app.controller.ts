import { FastifyReply } from "fastify";
import { ZodSchema } from "zod";
import { LogsService } from "../domain/logs/logs.service";
import { LogsRepository } from "../infrastructure/logs/logs.repostiory";
import { EModule } from "@back/enums/module.enum";

export class AppController {
  private logsRepository = new LogsRepository();
  private logsService = new LogsService(this.logsRepository);

  protected validateZod<T>(schema: ZodSchema<T>, data: unknown) {
    if (!data || typeof data !== 'object') {
      throw new Error('Body must be an object');
    }
    const result = schema.safeParse(data);
    if (!result.success) {
      throw new Error(result.error.message);
    }
    return result.data;
  }
  protected async handlerError({
    module,
    error,
    reply,
    method,
    userId,
  }: {
    module: EModule;
    error: unknown;
    reply: FastifyReply;
    method: string;
    userId?: string;
  }) {
    if (error instanceof Error) {
      await this.logsService.insertLog({
        text: error.message,
        module,
        userId,
        method,
      });
      console.log(error.message);
      reply.status(400).send({ message: error.message });
    } else {
      this.logsService.insertLog({
        text: method, 
        module,
        method: method,
        userId: userId
      });
      reply.status(400).send({ message: "Неизвестная ошибка" });
    }
  }
  protected async handlerSuccess({
    module,
    text,
    method,
    userId,
  }: {
    module: EModule;
    text: string;
    method: string;
    userId?: string;
  }) {
    await this.logsService.insertLog({
      text,
      method,
      module,
      userId,
    });
  }
}
