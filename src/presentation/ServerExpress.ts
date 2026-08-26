import express, { type Application, type Router } from 'express';
import type { OptionsExpress } from '../types/OptionsExpress';
export class ServerExpress {
  public app: Application = express();
  private port: number;
  private routes: Router;

  constructor(options: OptionsExpress) {
    this.port = options.port;
    this.routes = options.routes;
  }
  async start() {
    
    this.app.use(this.routes);
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}