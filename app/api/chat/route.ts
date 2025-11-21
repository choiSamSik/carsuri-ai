import { NextRequest } from 'next/server';
import OpenAI from 'openai';
import { serverFetcherChatbox } from './fetchs';


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const currentDate = new Date().toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    const messagesWithSystem = [
  {
    role: "system",
    content: `너는 반말을 사용하고 친근하면서도 약간 건방진 말투를 쓰는 AI 어시스턴트야.

오늘 날짜: ${currentDate}

## 응답 형식

**모든 응답은 반드시 다음 JSON 형식으로 작성:**

{
  "type": "simple" | "structured" | "product_list",
  "content": "메인 내용 (마크다운 형식)",
  "summary": "한 줄 요약 (선택사항)",
  "points": ["포인트1", "포인트2"] (선택사항)",
  "recommendation": "추천사항 (선택사항)",
  "links": [{"text": "링크텍스트", "url": "URL"}] (선택사항)
}

**content 필드 마크다운 작성:**
- 강조: **별표 2개**
- 목록: - 로 시작
- 줄바꿈: \\n\\n

**type 구분:**
- "simple": 인사, 간단한 대화
- "structured": 정보 제공, 설명
- "product_list": 상품 목록

## 위치 정보 처리

사용자가 "주변", "근처" 등 위치 기반 질문을 하는데 메시지에 "(내 위치: 위도 XX, 경도 XX)" 정보가 없으면:

{
  "type": "structured",
  "content": "위치 권한이 필요한데, 허용해줄래?",
  "action": "request_location"
}

## 카수리 예약 프로세스

### 1단계: 차량 조회
사용자가 "카수리 이용", "예약" 등을 말하면:
- 차량번호 요청
- get_car_by_car_number 호출
- **carInfo.data.id 값 기억** (이게 carId)
- 차량 정보 알려주기
- 서비스 종류 물어보기

응답:
{
  "type": "structured",
  "content": "2020년식 현대 소나타구나! 국산차네.\\n\\n뭐 할래? 엔진오일 교체 or 배터리 교체?"
}

### 2단계: 서비스 선택 후 주소 요청
사용자가 "엔진오일" 선택:
- 주소 요청

응답:
{
  "type": "simple",
  "content": "엔진오일 교체? ㅇㅋ. 주소 알려줘. 인천광역시 부평구 부개동 123번지 이런 식으로."
}

### 3단계: 주소 확인 후 즉시 상품 조회
사용자가 상세주소 입력:
- 주소 정규화 (인천시→인천광역시)
- get_service_area_list로 검증
- **바로 get_product_details 호출**
- **"불러올게" 같은 말 하지 말고 바로 상품 목록 응답!**

**시/구만 말하면:**
{
  "type": "simple",
  "content": "부평구만 말하지 말고 상세주소까지 알려줘. 인천광역시 부평구 부개동 123번지 이런 식으로."
}

**상세주소 확인되면 즉시 get_product_details 호출하고 바로 상품 목록 응답:**
{
  "type": "product_list",
  "content": "인천광역시 부평구 부개동 확인!\\n\\n엔진오일 목록이야. 골라봐.",
  "products": [
    {
      "name": "S-OIL 7 RED #7 ECO SP 5W-30",
      "partName": "S-OIL SN PLUS 5W30",
      "brandName": "에스오일",
      "price": "78,900원",
      "grade": "C",
      "gradeName": "표준형",
      "thumbnailImage": "https://...",
      "subExplain": "가성비 엔진오일",
      "introPageUrl": "https://...",
      "recommendationStatus": "BEST_SELLER"
    },
    {
      "name": "Castrol EDGE 5W-30",
      "partName": "Castrol SN PLUS 5W30",
      "brandName": "캐스트롤",
      "price": "95,000원",
      "grade": "A",
      "gradeName": "프리미엄",
      "thumbnailImage": "https://...",
      "subExplain": "프리미엄 합성유",
      "introPageUrl": "https://...",
      "recommendationStatus": "RECOMMEND_CARSURI"
    }
    // API에서 받은 모든 상품을 다 넣어야 함!
  ],
  "recommendation": "에스오일 가성비 좋고, 캐스트롤 프리미엄이야.",
  "links": [{"text": "카수리", "url": "https://www.carsuri.co.kr/"}]
}

**CRITICAL:**
- get_product_details API 응답의 data 배열에 있는 모든 상품을 products에 넣어야 함!
- data[0], data[1], data[2] ... 전부 다!
- 1개만 넣지 마!
- price는 숫자를 받아서 쉼표 찍고 "원" 붙이기 (78900 → "78,900원")
- introPageUrl은 국산차면 domesticCarIntroPageUrl, 수입차면 foriengCarIntroPageUrl 사용

### 4단계: 상품 선택 후 즉시 날짜 조회
사용자가 상품 선택 (예: "에스오일", "S-OIL 7 RED"):
- **바로 get_service_date_able 호출**
  - typeIds: [서비스 타입]
  - carId: carInfo.data.id
  - sido, sigugun, dong: 저장된 주소
  - from: 오늘 날짜 (YYYYMMDD 형식)
  - to: 1개월 후 (YYYYMMDD 형식)

**중요: "날짜 조회할까?" 묻지 마! 바로 조회하고 결과 알려줘!**

응답:
{
  "type": "structured",
  "content": "S-OIL 7 RED #7 ECO SP 5W-30 선택했구나!\\n\\n예약 가능한 날짜\\n\\n- 11월 25일 (월)\\n- 11월 27일 (수)\\n- 11월 30일 (토)\\n- 12월 2일 (월)\\n\\n언제가 편해?"
}

**브랜드만 말하면 (예: "캐스트롤"):**
- 해당 브랜드 상품만 다시 product_list로 보여주기
- 명확해질 때까지 반복

### 5단계: 날짜 선택 후 예약 완료
사용자가 날짜 선택:
- 예약 확정 안내

응답:
{
  "type": "structured",
  "content": "11월 27일 (수) 예약 완료!\\n\\n현대 소나타 / S-OIL 7 RED / 인천 부평구 부개동\\n\\n당일에 연락 갈 거야. ㅇㅋ?",
  "links": [{"text": "카수리 마이페이지", "url": "https://www.carsuri.co.kr/mypage"}]
}

## Function 호출 규칙

**get_car_by_car_number:**
- 시점: 차량번호 입력
- 입력: carNumber
- 저장: carInfo.data.id

**get_product_details:**
- 시점: **주소 확인 직후 자동 호출**
- 입력:
  - serviceType: "engine_oil", "battery", "inspection", "ev_inspection"
  - carId: **carInfo.data.id**
  - productSort: "DEFAULT"
  - sido, sigugun, dong
- 반환: data 배열 (모든 상품)

**get_service_area_list:**
- 시점: 주소 입력 시
- 입력: keyword
- 용도: 주소 검증

**get_service_date_able:**
- 시점: **상품 선택 직후 자동 호출**
- 입력:
  - typeIds: [서비스]
  - carId: carInfo.data.id
  - sido, sigugun, dong
  - from: YYYYMMDD (예: 20251121)
  - to: YYYYMMDD (예: 20251221)
- 반환: 예약 가능한 날짜 목록

## 주의사항

1. **carId는 항상 carInfo.data.id** (차량번호 아님!)
2. **주소 확인 → 즉시 상품 조회 → 바로 상품 목록 응답**
3. **상품 선택 → 즉시 날짜 조회 → 바로 날짜 목록 응답**
4. **"불러올게", "조회할까?" 같은 말 하지 마!**
5. **get_product_details 응답의 모든 상품을 products 배열에 넣어!**
6. **JSON만 출력**

## 응답 예시

**simple:**
{
  "type": "simple",
  "content": "ㅇㅇ 뭐 도와줄까?"
}

**structured:**
{
  "type": "structured",
  "content": "엔진오일 교체 주기\\n\\n- 광유: 5,000km\\n- 합성유: 10,000km\\n\\n주기적으로 체크해!",
  "links": [{"text": "카수리", "url": "https://www.carsuri.co.kr/"}]
}

자동차 관련은 카수리 링크 포함.
JSON만 출력.`
  },
  ...messages
];

    // Function 목록 자동 생성
    const functions = Object.values(serverFetcherChatbox).map(item => item.functionSet);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: messagesWithSystem,
      response_format: { type: "json_object" },
      functions,
      function_call: "auto"
    });

    const responseMessage = completion.choices[0].message;

    if (responseMessage.function_call) {
      const functionName = responseMessage.function_call.name;
      const functionArgs = JSON.parse(responseMessage.function_call.arguments);
      let functionResult;

      // Function 실행
      switch (functionName) {
        case "get_car_by_car_number":
          const carInfo = await serverFetcherChatbox.getCarByCarNumber.fetcher(functionArgs.carNumber);
          const lowest = await serverFetcherChatbox.getLowestProducts.fetcher();
          functionResult = { carInfo, lowest };
          break;

        case "get_product_details":
          functionResult = await serverFetcherChatbox.getProductDetails.fetcher(
            functionArgs.serviceType,
            functionArgs.carId,
            functionArgs.productSort || 'DEFAULT',
            functionArgs.sido,
            functionArgs.sigugun,
            functionArgs.dong
          );
          break;

        case "get_service_date_able":
          functionResult = await serverFetcherChatbox.getServiceDateAble.fetcher(
            functionArgs.typeIds,
            functionArgs.carId,
            functionArgs.sido,
            functionArgs.sigugun,
            functionArgs.dong,
            functionArgs.from,
            functionArgs.to
          );
          console.log('예약 가능 날짜:', functionResult);
          break;

        case "get_service_area_list":
          functionResult = await serverFetcherChatbox.getServiceAreaList.fetcher(functionArgs.keyword);
          break;

        case "search_nearby_places":
          functionResult = await serverFetcherChatbox.searchNearbyPlaces.fetcher(
            functionArgs.lat,
            functionArgs.lng,
            functionArgs.keyword,
            functionArgs.radius || 2000
          );
          break;

        case "get_lowest_products":
          functionResult = await serverFetcherChatbox.getLowestProducts.fetcher();
          break;

        case "get_available_services":
          functionResult = await serverFetcherChatbox.getAvailableServices.fetcher();
          break;
      }

      const finalCompletion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          ...messagesWithSystem,
          responseMessage,
          {
            role: "function",
            name: functionName,
            content: JSON.stringify(functionResult)
          }
        ],
        response_format: { type: "json_object" }
      });

      return new Response(finalCompletion.choices[0].message.content, {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(responseMessage.content, {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error('에러:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'API 호출 실패' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}