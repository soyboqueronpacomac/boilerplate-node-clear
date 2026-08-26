import 'dotenv/config';
import env from 'env-var';

const get = env.get;

export const envsAdapter = {
  PORT: get('PORT').default('9000').asPortNumber(),
}