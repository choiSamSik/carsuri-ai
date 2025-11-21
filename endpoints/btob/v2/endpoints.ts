import { IGetReqStatsWorkStatesQueries } from "@/app/api/btob/v1/stats"
import { IGetSchedules } from "@/app/api/btob/v2/schedules"
import { toQuery } from "@/util"

const stats = {
  default : () => `/btob/v2/stats`,
  workStates : (query : IGetReqStatsWorkStatesQueries) => `${stats.default()}/work-states?${toQuery(query)}`
}

const schedules = {
  default : `/btob/v2/schedules`,
  def : (query : IGetSchedules ) => `${schedules.default}?${toQuery(query)}&searchKeywordType=CAR_NUMBER&searchCenterType=CARCENTER_NAME&isRunoil=true&page=0&size=50&fromDate=20251007&toDate=20251014`,
}

export const endpoints = {
  stats,
  schedules
}