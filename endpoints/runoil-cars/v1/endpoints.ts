import { IGetReqOrdersQueries, IPutAssignToWorkshopQueries } from "@/app/api/control/v1/orders"
import { IGetReqWorkshopQueries } from "@/app/api/control/v1/workshop"
import { IGetReqZoneQueries } from "@/app/api/control/v1/zone"
import { toQuery } from "@/util"




export const endpoints  = {
  DEFAULT_EP : `/runoil-cars/v1`,
  // default : (query : IGetReqOrdersQueries) => `${endpoints.DEFAULT_EP}?${toQuery(query)}`,
  carNumbers : {
    default : () => `${endpoints.DEFAULT_EP}/car-numbers`,
    carNumber : (carNumber:string) => `${endpoints.carNumbers.default()}/${carNumber}`
  }
}
