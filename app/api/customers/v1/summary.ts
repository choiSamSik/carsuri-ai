import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"

export interface IGetReqSummaryQueries {
  enabled : boolean
}

const getSummary = (query : IGetReqSummaryQueries) => {
  return fetcher.get<IGetReqSummaryQueries, any>(ENDPOINTS.customers.v1.endpoints.summary(query), {
    withCredentials: false
  })
}

export const summary = {
  getSummary
}