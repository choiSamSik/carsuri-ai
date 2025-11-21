import { IGetReqOrdersQueries, IPutAssignToWorkshopQueries } from "@/app/api/control/v1/orders"
import { IGetReqWorkshopQueries } from "@/app/api/control/v1/workshop"
import { IGetReqZoneQueries } from "@/app/api/control/v1/zone"
import { toQuery } from "@/util"



const zone = (query : IGetReqZoneQueries) => {
  return `/control/v1/zone?${toQuery(query)}`
}

// const workshop = (query : IGetReqWorkshopQueries) => {
//   return `/control/v1/workshop?${toQuery(query)}`
// }

const workshop = {
  DEFAULT_EP : `/control/v1/workshop`,
  default : (query : IGetReqWorkshopQueries) => `${workshop.DEFAULT_EP}?${toQuery(query)}`,
  types : () => `${workshop.DEFAULT_EP}/types`
}



const orders = {
  DEFAULT_EP : `/control/v1/orders`,
  default : (query : IGetReqOrdersQueries) => `${orders.DEFAULT_EP}?${toQuery(query)}`,
  orderNumber : (orderNumber : number) => `${orders.DEFAULT_EP}/${orderNumber}`,
  car : {
    trunk :{
      open : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/car/trunk/open`
    },
    door : {
      open : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/car/door/open`,
      close : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/car/door/close`
    },
    horn : {
      on : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/car/horn/on`
    },
    hazard : {
      on : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/car/hazard/on`
    }
  },
  message : {
    default : (orderNumber : number) => `${orders.orderNumber(orderNumber)}/message`,
    partners : (orderNumber : number) => `${orders.message.default(orderNumber)}/partners`,
    repair : (orderNumber : number) => `${orders.message.partners(orderNumber)}/repair`,
    repairAndDelivery : (orderNumber : number) => `${orders.message.partners(orderNumber)}/repair-and-delivery`
  },
  assignToWorkShop : (query:IPutAssignToWorkshopQueries) => `${orders.DEFAULT_EP}/${query.orderId}/assign-to-workshop/${query.workshopId}`
}




const customer = {
  default : () => `/control/v1/customer`,
  status : () => `${customer.default()}/status`
}


export const endpoints = {
  zone,
  workshop,
  orders,
  customer
}
