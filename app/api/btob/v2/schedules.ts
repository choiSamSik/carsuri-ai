import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"


export interface IGetSchedules {
  searchKeyword : string
  dateType : string
}

const getSchedules = (query: IGetSchedules) => {
  return fetcher.get<IGetSchedules, any>(ENDPOINTS.btob.v2.endpoints.schedules.def(query));
}

export const schedules = {
  getSchedules
}