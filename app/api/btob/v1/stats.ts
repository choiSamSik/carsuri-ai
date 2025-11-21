import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"

export interface IGetReqStatsWorkStatesQueries {
  corporationIds : string[]
  from? : string
  repairTypeCateCode? : string
  repairTypeItemCodes? : string[]
  repairTypeSubItemCode? : string
  sido? : string
  to? : string
}

const getStatsWorkStates = (query : IGetReqStatsWorkStatesQueries) => {
  console.log(toQuery(query))
  return fetcher.get<IGetReqStatsWorkStatesQueries, any>(ENDPOINTS.btob.v1.endpoints.stats.workStates(query), {
    withCredentials: false
  })
}

export const stats = {
  getStatsWorkStates
}