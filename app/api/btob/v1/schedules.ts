import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"


export interface IPutScheduleIdCarcenterIdAssign {
  scheduleId : number
  carcenterId : number
}

const putSchedulesCarCenterAssign = (query: IPutScheduleIdCarcenterIdAssign) => {
  return fetcher.put<IPutScheduleIdCarcenterIdAssign, any>(ENDPOINTS.btob.v1.endpoints.schedules.assign(query), {
    withCredentials: true,
  });
}

export const schedules = {
  putSchedulesCarCenterAssign
}