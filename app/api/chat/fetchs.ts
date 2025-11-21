import axios from 'axios';
import { cookies } from 'next/headers';
import { createServerSideFetcher } from '@/config/axios-server';
import { ENDPOINTS } from '@/endpoints';

export const serverFetcherChatbox = {
  getAvailableServices: {
    fetcher: async () => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const response = await serverFetcher.get('/reserves/v1/products/types');
        return response.data;
      } catch (error) {
        console.error('서비스 목록 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_available_services",
      description: "카수리에서 제공하는 서비스",
      parameters: { type: "object", properties: {}, required: [] }
    },
  },

  getCarByCarNumber: {
    fetcher: async (carNumber: string) => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const response = await serverFetcher.get(ENDPOINTS.runoilCars.v1.endpoints.carNumbers.carNumber(carNumber));
        return response.data;
      } catch (error) {
        console.error('차량 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_car_by_car_number",
      description: "차량 정보 조회",
      parameters: {
        type: "object",
        properties: {
          carNumber: { type: "string" }
        },
        required: ["carNumber"]
      }
    },
  },

  getLowestProducts: {
    fetcher: async () => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const response = await serverFetcher.get(ENDPOINTS.products.v1.endpoints.lowest.default());
        return response.data;
      } catch (error) {
        console.error('최저가 상품 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_lowest_products",
      description: "카수리 최저가 상품 조회",
      parameters: {
        type: "object",
        properties: {},
        required: []
      }
    },
  },

  getProductDetails: {
    fetcher: async (
      serviceType: string,
      carId: number,
      productSort: 'DEFAULT' | 'PRICE_ASC' | 'PRICE_DESC' = 'DEFAULT',
      sido?: string,
      sigugun?: string,
      dong?: string
    ) => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const endpoint = ENDPOINTS.reserves.v1.endpoints.products.list({
          typeIds: [serviceType],
          carId
        });
        const response = await serverFetcher.get(endpoint, {
          params: {
            productSort,
            ...(sido && { sido }),
            ...(sigugun && { sigugun }),
            ...(dong && { dong })
          }
        });
        return response.data;
      } catch (error) {
        console.error('상품 상세 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_product_details",
      description: "상품 상세 조회",
      parameters: {
        type: "object",
        properties: {
          serviceType: {
            type: "string",
            enum: ["engine_oil", "battery", "inspection", "ev_inspection"]
          },
          carId: { type: "number" },
          productSort: {
            type: "string",
            enum: ["DEFAULT", "PRICE_ASC", "PRICE_DESC"],
            default: "DEFAULT"
          },
          sido: { type: "string" },
          sigugun: { type: "string" },
          dong: { type: "string" }
        },
        required: ["serviceType", "carId"]
      }
    },
  },

  getServiceAreaList: {
    fetcher: async (keyword: string) => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const response = await serverFetcher.get(ENDPOINTS.reserves.v2.endpoints.serviceAreas({
          page: 0,
          size: 50,
          keyword
        }));
        return response.data;
      } catch (error) {
        console.error('서비스 지역 목록 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_service_area_list",
      description: "주소 검색",
      parameters: {
        type: "object",
        properties: {
          keyword: { type: "string" }
        },
        required: ["keyword"]
      }
    },
  },

  getServiceDateAble: {
    fetcher: async (
      typeIds: string[],
      carId: number,
      sido: string,
      sigugun: string,
      dong: string,
      from: string,
      to: string
    ) => {
      try {
        const cookieStore = cookies();
        const serverFetcher = createServerSideFetcher(cookieStore);
        const response = await serverFetcher.get(
          ENDPOINTS.reserves.v1.endpoints.dataTableProductsTypesCars({
            typeIds,
            carId,
            querys: { sido, sigugun, dong, from, to }
          })
        );
        return response.data;
      } catch (error) {
        console.error('예약 가능 날짜 조회 실패:', error);
      }
    },
    functionSet: {
      name: "get_service_date_able",
      description: "예약 가능 날짜 조회",
      parameters: {
        type: "object",
        properties: {
          typeIds: {
            type: "array",
            items: { type: "string" }
          },
          carId: { type: "number" },
          sido: { type: "string" },
          sigugun: { type: "string" },
          dong: { type: "string" },
          from: { type: "string", description: "YYYYMMDD" },
          to: { type: "string", description: "YYYYMMDD" }
        },
        required: ["typeIds", "carId", "sido", "sigugun", "dong", "from", "to"]
      }
    },
  },

  searchNearbyPlaces: {
    fetcher: async (lat: number, lng: number, keyword: string, radius: number = 2000) => {
      try {
        const response = await axios.get('https://dapi.kakao.com/v2/local/search/keyword.json', {
          headers: {
            'Authorization': `KakaoAK ${process.env.KAKAO_REST_API_KEY}`,
            'KA': 'sdk/1.0 os/javascript lang/ko-KR device/WebBrowser origin/http://localhost:3333',
          },
          params: {
            query: keyword,
            x: lng,
            y: lat,
            radius: radius,
            sort: 'distance',
          }
        });
        const places = response.data.documents.slice(0, 5);
        return {
          keyword: keyword,
          location: { lat, lng },
          places: places.map((place: any) => ({
            name: place.place_name,
            address: place.road_address_name || place.address_name,
            distance: `${place.distance}m`,
            phone: place.phone,
            url: place.place_url,
          })),
        };
      } catch (error: any) {
        console.error('장소 검색 실패:', error.response?.data || error.message);
        return { error: '장소 검색 실패' };
      }
    },
    functionSet: {
      name: "search_nearby_places",
      description: "주변 장소 검색",
      parameters: {
        type: "object",
        properties: {
          lat: { type: "number" },
          lng: { type: "number" },
          keyword: { type: "string" },
          radius: { type: "number", default: 2000 }
        },
        required: ["lat", "lng", "keyword"]
      }
    },
  },
};