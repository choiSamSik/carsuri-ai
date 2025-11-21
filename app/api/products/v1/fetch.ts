import { fetcher } from "@/config/axios-client"
import { ENDPOINTS } from "@/endpoints"
import { toQuery } from "@/util"


// export interface IGetCarByCarNumber {
//   carNumber : string
// }


const getLowest = () => {
  return fetcher.get<{}, any>(ENDPOINTS.products.v1.endpoints.lowest.default(), {
    withCredentials: true,
  });
}

export const fetchs  = {
  getLowest
}