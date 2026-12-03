import { onRequestOptions as __api_orders_ts_onRequestOptions } from "/root/zahrani-deploy/functions/api/orders.ts"
import { onRequestPost as __api_orders_ts_onRequestPost } from "/root/zahrani-deploy/functions/api/orders.ts"

export const routes = [
    {
      routePath: "/api/orders",
      mountPath: "/api",
      method: "OPTIONS",
      middlewares: [],
      modules: [__api_orders_ts_onRequestOptions],
    },
  {
      routePath: "/api/orders",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_orders_ts_onRequestPost],
    },
  ]