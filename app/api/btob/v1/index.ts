import { schedules } from "./schedules";
import { stats } from "./stats";


export const v1 = {
  stats,
  schedules
}


// 업체 할당 API
// PUT /api/btob/v1/schedules/{scheduleId}/carCenter/{carcenterId}/assign

// https://api-dev.carsuri.co.kr/btob/swagger/swagger-ui.html#/14.%20%ED%86%B5%EA%B3%84/getWorkStateStatUsingGET



// 문잠금/문열림/경고등/경적
// https://api-dev.carsuri.co.kr/control/swagger-ui/index.html#/Car/openTrunk

// 정비요청 복사,  정비(탁송)요청 복사

// 핸들러 신청
// OutLink : https://docs.google.com/spreadsheets/d/1YKPcCseKPCmZWRH9jx6-Nh-L8orRqMynJexz75lrAhQ/edit?gid=0#gid=0

// 장애카드 보기
// 비정기 건일 경우만 노출
// OutLink : https://partnerop.socar.kr/detail_lesion?id={고객사 오더번호}

// 정비이력
// OutLink : https://partnerop.socar.kr/partner/record_index?s_keyword_type=car_num&s_keyword={차량번호}