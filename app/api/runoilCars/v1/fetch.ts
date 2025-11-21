import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"


export interface IGetCarByCarNumber {
  carNumber : string
}


const getCarByCarNumber = (query : IGetCarByCarNumber) => {
  return fetcher.get<{}, any>(ENDPOINTS.runoilCars.v1.endpoints.carNumbers.carNumber(query.carNumber), {
    withCredentials: true,
  });
}

export const carNumbers  = {
  getCarByCarNumber
}