import { ingMap } from "@/util/ingmap/util";

export const BASE_URL = {
  /** Auth(모두 접근 가능) */
  auth: {
    default: () => `/auth`,
    sns: {
      default: () => `${BASE_URL.auth.default()}/sns`,
    },
    join: {
      default: () => `${BASE_URL.auth.default()}/join`,
    },
    create: {
      default: () => `${BASE_URL.auth.default()}/create`,
      finish: () => `${BASE_URL.auth.create.default()}/finish`,
    },
    find: {
      default: () => `${BASE_URL.auth.default()}/find`,
    },
  },


  map : {
    default: () => '/map'
  },

  btob: {
    smartControl: (orderNumber:number) => {
      if(ingMap.isProduction()){
        return `http://smart-control.carsuri.co.kr/v2/control-service-schedule?id=${orderNumber}`
      } else {
        return `http://smart-control.dev.carsuri.co.kr/v2/control-service-schedule?id=${orderNumber}`
      }
    }
  }


};
