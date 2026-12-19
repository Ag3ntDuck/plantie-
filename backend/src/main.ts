import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module.js';
import {setupSwagger} from "./config/swagger.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api')
  setupSwagger(app)



  app.enableCors({
    origin: 'http://localhost:3001', // разрешаем запросы с вашего Next.js
  });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
