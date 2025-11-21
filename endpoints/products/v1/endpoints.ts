export const endpoints  = {
  DEFAULT_EP : `/products/v1`,
  // default : (query : IGetReqOrdersQueries) => `${endpoints.DEFAULT_EP}?${toQuery(query)}`,
  lowest : {
    default : () => `${endpoints.DEFAULT_EP}/lowest`,
    // carNumber : (carNumber:string) => `${endpoints.carNumbers.default()}/${carNumber}`
  }
}


