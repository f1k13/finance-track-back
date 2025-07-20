
import Fastify from "fastify";
import cors from "@fastify/cors";
import { PREFIX } from "@back/consts/app";
import { EModule } from "@back/enums/module.enum";
import { createAppContainer } from "@back/modules/app.module";
export async function buildApp() {
  const app = Fastify();
  app.decorateRequest("user", null);
  app.register(cors, {
    origin: ["*"],
    allowedHeaders: ["*"],
    methods: ["*"],
  });
  const container = createAppContainer(app);
  const userRoutes = container.get(EModule.USER);
  const authRoutes = container.get(EModule.AUTH)
  const allRouters = [userRoutes, authRoutes];
  for (const router of allRouters) {
    app.register(router.register(), { prefix: PREFIX });
  }
  return app;
}
