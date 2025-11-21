import { IGetReqSummaryQueries } from "@/app/api/customers/v1/summary"
import { toQuery } from "@/util"



const summary = (query : IGetReqSummaryQueries) => {
  return `/customers/v1/summary?${toQuery(query)}`
}


export const endpoints = {
  summary,
}