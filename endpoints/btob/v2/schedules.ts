import { toQuery } from "@/util"

const baseSchedules = (query : any) => {
  
  return `/btob/v2/schedules?${toQuery(query)}`
}

export const schedules = {
  baseSchedules,
}