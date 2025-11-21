import { BASE_URL } from '@/const/url';
import { useHistoryStore } from '@/store/history.state';

export const handleBack = () => {
  const { callbackStack, pop } = useHistoryStore.getState();

  if (callbackStack.length > 1) {
    // 콜백 스택에 모달 상태가 여러 개 있으면, 마지막 모달을 닫고
    pop();
  } else if (window.history.length > 1) {
    // 히스토리 스택이 있으면 뒤로 가기
    window.history.back();
  } else {
    // 기본 URL로 이동
    //window.location.href = BASE_URL.property.default();
  }
};
