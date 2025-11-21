
import { customer } from "./customer";
import { orders } from "./orders";
import { workshop } from "./workshop";
import { zone } from "./zone";

export interface ILngLatDt {
  longitude : number
  latitude : number
  distance : number
}

export const v1 = {
  zone,
  workshop,
  orders,
  customer
}
