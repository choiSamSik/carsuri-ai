import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"

const getCustomerStatus = () => {
  return fetcher.get<{}, any>(ENDPOINTS.control.v1.endpoints.customer.status(),{
    withCredentials: false
  })
}



export const customer = {
  getCustomerStatus,
}