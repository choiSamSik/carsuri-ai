import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { IGetReqZoneQueries } from "./zone"
import { ILngLatDt } from "."

export type FacilityType =
  | 'HANKOOK_TIRE'
  | 'HANKOOK_TIRE_OUTSOURCING'
  | 'SERVICE_CENTER'
  | 'OUTSOURCING'
  | 'MECHNIC_GROUP'
  | 'TIRE_SHOP'
  | 'TIRE_STORAGE'
  | 'FIRST_CLASS_REPAIR_PLANT'
  | 'SECOND_CLASS_REPAIR_PLANT'
  | 'THIRD_CLASS_REPAIR_PLANT'
  | 'RENT_CAR'
  | 'ETC';
export interface IGetReqWorkshopQueries extends ILngLatDt {
  types? : FacilityType[]
  customerIds? : string[]
}

const getWorkshop = (query : IGetReqWorkshopQueries) => {
  return fetcher.get<IGetReqWorkshopQueries, any>(ENDPOINTS.control.v1.endpoints.workshop.default(query), {
    withCredentials: false
  })
}

// 워크샵 타입 어떤게 있는지 알려주는 api
const getWorkshopTypes = () => {
  return fetcher.get<any, any>(ENDPOINTS.control.v1.endpoints.workshop.types(), {
    withCredentials: false
  })
}

export const workshop = {
  getWorkshop,
  getWorkshopTypes
}