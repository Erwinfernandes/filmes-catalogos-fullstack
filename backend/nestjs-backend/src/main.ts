import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // HABILITA O CORS PARA PERMITIR REQUISIÇÕES DO FRONTEND
  app.enableCors({
    origin: '*', // Ou 'http://localhost:5173' se usar Vite, etc.
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000); // backend na porta 3000
  
  

}
bootstrap();
