import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"
import { IGetReqStatsWorkStatesQueries } from "../v1/stats"


const getStatsWorkStates = (query : IGetReqStatsWorkStatesQueries) => {
  console.log(toQuery(query))
  return fetcher.get<IGetReqStatsWorkStatesQueries, any>(ENDPOINTS.btob.v2.endpoints.stats.workStates(query), {
    withCredentials: false
  })
}

export const stats = {
  getStatsWorkStates
}