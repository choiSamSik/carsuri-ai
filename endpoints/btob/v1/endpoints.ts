import { IPutScheduleIdCarcenterIdAssign } from "@/app/api/btob/v1/schedules"
import { IGetReqStatsWorkStatesQueries } from "@/app/api/btob/v1/stats"
import { toQuery } from "@/util"

const stats = {
  default : () => `/btob/v1/stats`,
  workStates : (query : IGetReqStatsWorkStatesQueries) => `${stats.default()}/work-states?${toQuery(query)}`
}

const schedules = {
  default : `/btob/v1/schedules`,
  assign : (query : IPutScheduleIdCarcenterIdAssign ) => `${schedules.default}/${query.scheduleId}/carCenter/${query.carcenterId}/assin`,
  
}

export const endpoints = {
  stats,
  schedules
}