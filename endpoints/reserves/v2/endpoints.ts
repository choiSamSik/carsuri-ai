import { IGetReqOrdersQueries, IPutAssignToWorkshopQueries } from "@/app/api/control/v1/orders"
import { IGetReqWorkshopQueries } from "@/app/api/control/v1/workshop"
import { IGetReqZoneQueries } from "@/app/api/control/v1/zone"
import { IGetReqProductsWithoutAddress } from "@/app/api/reserves/v1/fetch"
import { toQuery } from "@/util"


export interface IGetProductsWithoutAddress {
  typeIds : string[]
  carId : number
}


export const endpoints  = {
  DEFAULT_EP : `/reserves/v2`,
  default : (query : IGetReqOrdersQueries) => `${endpoints.DEFAULT_EP}?${toQuery(query)}`,
  serviceAreas : (query : {
    page: number;
    size: number;
    keyword : string;
  }) => `${endpoints.DEFAULT_EP}/service-areas?${toQuery(query)}`
}
