import type { Router } from 'express';

export interface OptionsExpress {
  port: number;
  routes: Router;
}