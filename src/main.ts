import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { apiReference } from '@scalar/nestjs-api-reference';
import { readFileSync } from 'fs';
import { join } from 'path';
import * as YAML from 'js-yaml';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /**
   * Scalar Documentaion
   */
  const yamlFile = readFileSync(join(process.cwd(), 'openapi.yaml'), 'utf8');
  const spec = YAML.load(yamlFile);

  app.use(
    '/docs',
    apiReference({
      content: spec as string,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
