import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { ILngLatDt } from "."


export interface IGetReqZoneQueries extends ILngLatDt {}


const getZone = (query : IGetReqZoneQueries) => {
  return fetcher.get<IGetReqZoneQueries, any>(ENDPOINTS.control.v1.endpoints.zone(query), {
    withCredentials: false
  })
}



export const zone = {
  getZone,
}