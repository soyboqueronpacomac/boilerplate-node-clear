import { envsAdapter } from "./config/envs/envs.adapter";
import { AppRoutes } from "./presentation/routes/AppRoutes";
import { ServerExpress } from "./presentation/ServerExpress";

(()=>{
  main()
})()

async function main() {

  await new ServerExpress({
    port: envsAdapter.PORT,
    routes: AppRoutes.routes
  }).start();
}