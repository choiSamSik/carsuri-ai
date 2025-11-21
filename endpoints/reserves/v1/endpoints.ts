import { IGetReqOrdersQueries, IPutAssignToWorkshopQueries } from "@/app/api/control/v1/orders"
import { IGetReqWorkshopQueries } from "@/app/api/control/v1/workshop"
import { IGetReqZoneQueries } from "@/app/api/control/v1/zone"
import { IGetReqProductsWithoutAddress } from "@/app/api/reserves/v1/fetch"
import { toQuery } from "@/util"


export interface IGetProductsWithoutAddress {
  typeIds : string[]
  carId : number
}

export interface IGetDataTableProductsTypesCars {
  typeIds : string[]
  carId : number,
  querys : {
    sido: string;
    sigugun: string;
    dong: string;
    from: string;
    to: string;
  }
}

export const endpoints  = {
  DEFAULT_EP : `/reserves/v1`,
  default : (query : IGetReqOrdersQueries) => `${endpoints.DEFAULT_EP}?${toQuery(query)}`,
  dataTableProductsTypesCars : (query : IGetDataTableProductsTypesCars) => {
    console.log(`${endpoints.DEFAULT_EP}/date-tables/products/types/engine_oil/cars/738?${toQuery(query.querys)}`)
    return `${endpoints.DEFAULT_EP}/date-tables/products/types/engine_oil/cars/738?${toQuery(query.querys)}`
  },
  products : {
    default : () => `${endpoints.DEFAULT_EP}/products`,
    list : (querys : IGetProductsWithoutAddress) => `/reserves/v1/products/types/engine_oil/cars/738/non-members?productSort=DEFAULT`,
    types : () => `${endpoints.products.default()}/types`,
    withoutAddress : (querys : IGetProductsWithoutAddress) => {
      return `${endpoints.products.default()}/types/${querys.typeIds.join(',',)}/cars/${querys.carId}`
    }
  }
}
