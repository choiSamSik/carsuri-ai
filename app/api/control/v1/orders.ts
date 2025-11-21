import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { IGetReqZoneQueries } from "./zone"
import { ILngLatDt } from "."

export interface IGetReqOrdersQueries extends ILngLatDt {
  fromDate? : string
  toDate? : string
  customerIds? : string[]
  customersWorkStates? : string[]
  orderStates?: string[]
  orderCategory? : string[]
  carNumber? : string
}

export interface IPutAssignToWorkshopQueries {
  orderId : number
  workshopId : number
}

const putAssignToWorkshop = (query : IPutAssignToWorkshopQueries) => {
  return fetcher.get<IPutAssignToWorkshopQueries, any>(ENDPOINTS.control.v1.endpoints.orders.assignToWorkShop(query), {
    withCredentials: false
  })
}

const getOrders = (query : IGetReqOrdersQueries) => {
  return fetcher.get<IGetReqOrdersQueries, any>(ENDPOINTS.control.v1.endpoints.orders.default(query), {
    withCredentials: false
  })
}

const patchOrdersNumberCarDoorOpen = (orderNumber : number) => {
  return fetcher.patch<any, any>(ENDPOINTS.control.v1.endpoints.orders.car.door.open(orderNumber), {
    withCredentials: false
  })
}

const patchOrdersNumberCarDoorClose = (orderNumber : number) => {
  return fetcher.patch<any, any>(ENDPOINTS.control.v1.endpoints.orders.car.door.close(orderNumber), {
    withCredentials: false
  })
}

const patchOrdersNumberCarHornOn = (orderNumber : number) => {
  return fetcher.patch<any, any>(ENDPOINTS.control.v1.endpoints.orders.car.horn.on(orderNumber), {
    withCredentials: false
  })
}

const patchOrdersNumberCarHazardOn = (orderNumber : number) => {
  return fetcher.patch<any, any>(ENDPOINTS.control.v1.endpoints.orders.car.hazard.on(orderNumber), {
    withCredentials: false
  })
}

const getOrderNumberMessagePartnersRepair = (orderNumber : number) => {
  return fetcher.get<any, any>(ENDPOINTS.control.v1.endpoints.orders.message.repair(orderNumber), {
    withCredentials: false
  })
}

const getOrderNumberMessagePartnersRepairAndDelivery = (orderNumber : number) => {
  return fetcher.get<any, any>(ENDPOINTS.control.v1.endpoints.orders.message.repairAndDelivery(orderNumber), {
    withCredentials: false
  })
}


export const orders = {
  putAssignToWorkshop,
  getOrders,
  patchOrdersNumberCarDoorOpen,
  patchOrdersNumberCarDoorClose,
  patchOrdersNumberCarHornOn,
  patchOrdersNumberCarHazardOn,
  getOrderNumberMessagePartnersRepair,
  getOrderNumberMessagePartnersRepairAndDelivery
}

// 01호8375