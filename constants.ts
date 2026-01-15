
import { InspectionFailure } from './types';

export const FAILURE_REASONS: InspectionFailure[] = [
  // 대조 항목 (16종)
  {
    id: 'EQUIP_MISMATCH',
    category: '대조',
    title: '기기상이',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'ANT_CONFIG_MISMATCH',
    category: '대조',
    title: '안테나구성상이',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'ANT_GAIN',
    category: '대조',
    title: '안테나이득',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'ANT_MOUNT',
    category: '대조',
    title: '안테나설치대',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'OPERATOR_ISSUE',
    category: '대조',
    title: '무선종사자',
    description: '불합격 사유로는 무선종사자자격: [ ], 정원: [ ]',
    standardSolution: '무선종사자 자격 취득 후 kcom@kca.kr을 통해 무선 종사자 배치증명서, 자격증사본, 재직증명서를 첨부 부탁드립니다.'
  },
  {
    id: 'LOC_INDIV',
    category: '대조',
    title: '설치장소(개별)',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'UNAUTH_FREQ',
    category: '대조',
    title: '허가외주파수 설치/미설치',
    description: '허가외주파수 설치 여부에 따른 규정 위반',
    standardSolution: '1) 허가외주파수 설치 인 경우: 서울전파관리소 홈페이지 민원신청 후 허가증 제출(kcom@kca.kr) / 2) 허가외주파수 미설치 인 경우: 현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'EQUIP_REMOVAL',
    category: '대조',
    title: '기기임의철거',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '1) 장치 철회인 경우: 서울전파관리소 홈페이지 민원신청 후 허가증 제출(kcom@kca.kr) / 2) 재검사 요청시: 현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'FACILITY_MISSING',
    category: '대조',
    title: '무선설비미설치',
    description: '필수 무선 설비가 현장에 설치되어 있지 않음',
    standardSolution: '1) 장치 철회인 경우: 서울전파관리소 홈페이지 민원신청을 통해 허가 철회 부탁드립니다. / 2) 재검사 요청시: 현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'SAFETY_ISSUE',
    category: '대조',
    title: '안전시설미비',
    description: '안전 관련 시설 규격 미달',
    standardSolution: '안전시설설치확인서 제출 및 증빙사진 kcom@kca.kr로 발송부탁드립니다.'
  },
  {
    id: 'BATT_EXPIRED',
    category: '대조',
    title: '배터리 등 유효기간 경과',
    description: '불합격 사유로는 실제: [ ]',
    standardSolution: 'kcom@kca.kr을 통해 (EPIRB, 수색구조용위치정보송신장치, ELT) (전지, 자동이탈장치) 교체증명서 및 증빙사진 부탁드립니다.'
  },
  {
    id: 'PURPOSE_MISMATCH',
    category: '대조',
    title: '시설목적상이',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'NO_CERT',
    category: '대조',
    title: '인증서 미부착',
    description: 'KC인증 마크 등 식별 불가',
    standardSolution: '현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'EMISSION_MISMATCH',
    category: '대조',
    title: '전파형식 상이',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'ANT_DIR',
    category: '대조',
    title: '안테나 복사방향',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'MATCH_OTHER',
    category: '대조',
    title: '기타',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지 민원신청을 통해 변경 후 허가증 제출(kcom@kca.kr) 또는 현장재검사 02-3151-9912로 연락부탁드립니다.'
  },

  // 성능 항목 (8종)
  {
    id: 'ANT_PWR',
    category: '성능',
    title: '안테나공급전력',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '서울전파관리소 홈페이지(https://www.emsit.go.kr/cp/ai/LstReqFiles.do) 민원신청을 통해 변경 후 무선국 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'ACLP',
    category: '성능',
    title: '인접채널누설전력',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'SPURIOUS',
    category: '성능',
    title: '불요발사',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'BANDWIDTH',
    category: '성능',
    title: '대역폭',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사는 02-3151-9912로 연락부탁드립니다. 서류 변경은 서울전파관리소 홈페이지 민원신청을 통해 변경 후 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'FREQ_DEV',
    category: '성능',
    title: '주파수편차',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사로 02-3151-9912로 연락부탁드립니다.'
  },
  {
    id: 'INOPERABLE',
    category: '성능',
    title: '동작불능',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사는 02-3151-9912로 연락부탁드립니다. 서류 변경은 서울전파관리소 홈페이지 민원신청을 통해 변경 후 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'EMF_LEAK',
    category: '성능',
    title: '누설전자파',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사는 02-3151-9912로 연락부탁드립니다. 서류 변경은 서울전파관리소 홈페이지 민원신청을 통해 변경 후 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  },
  {
    id: 'PERF_OTHER',
    category: '성능',
    title: '기타',
    description: '불합격 사유로는 허가: [ ], 실제: [ ]',
    standardSolution: '현장재검사는 02-3151-9912로 연락부탁드립니다. 서류 변경은 서울전파관리소 홈페이지 민원신청을 통해 변경 후 허가증을 kcom@kca.kr로 보내주시기 바랍니다.'
  }
];
