import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { IGetProductsWithoutAddress } from "@/endpoints/reserves/v1/endpoints";
import { toQuery } from "@/util"


export interface IGetReqProductsWithoutAddress extends IGetProductsWithoutAddress {
  sido?: string
  sigugun?: string
  dong?: string
  productSort : 'DEFAULT' | 'PRICE_ASC' | 'PRICE_DESC'
}

const getProductTypes = () => {
  return fetcher.get<{}, any>(ENDPOINTS.reserves.v1.endpoints.products.types(), {
    // withCredentials: true,
  });
}

const getProductList = (querys : IGetReqProductsWithoutAddress) => {
  return fetcher.get<{}, any>(ENDPOINTS.reserves.v1.endpoints.products.list(querys), {
    
  });
}

const getProductListNoAddress = (querys : IGetReqProductsWithoutAddress) => {
  return fetcher.get<{}, any>(ENDPOINTS.reserves.v1.endpoints.products.withoutAddress(querys), {
      withCredentials: true,
  });
}

export const products  = {
  getProductTypes,
  getProductList,
  getProductListNoAddress
}