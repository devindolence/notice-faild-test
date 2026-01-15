
import { GoogleGenAI } from "@google/genai";
import { InspectionFailure, UserInfo } from "../types";

export const generateCorrectionReport = async (userInfo: UserInfo, failures: InspectionFailure[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const failureTitles = failures.map(f => f.title).join(', ');
  const failureDetails = failures.map((f, i) => 
    `[항목 ${i+1}: ${f.title}]\nㅇ 허가사항 : (데이터상의 ${f.title} 관련 허가 기준 요약)\nㅇ 실제사항 : (현장 불합격 현상: ${f.description})\nㅇ 조치방법 :\n  - ${f.standardSolution}`
  ).join('\n\n');

  const prompt = `
    당신은 무선국 검사 전문가입니다. 아래 정보를 바탕으로 시설자에게 보낼 안내 메시지를 작성하세요.
    반드시 아래 [출력 형식]을 엄격하게 준수해야 합니다.

    [시설자 정보]
    시설자명: ${userInfo.name}
    허가번호: ${userInfo.licenseNumber}
    
    [불합격 항목 데이터]
    ${failureDetails}
    
    [출력 형식]
    안녕하십니까? 무선국 검사관입니다.
    최근 실시한 무선국 검사 결과, ${failureTitles} 인한 불합격 사항이 발생하여 이에 대한 조치 방법을 안내해 드립니다. 원활한 무선국 운용을 위해 아래 절차에 따라 조속히 조치해 주시기 바랍니다.

    ㅇ 허가번호 : ${userInfo.licenseNumber}
    ㅇ 시설자명 : ${userInfo.name}

    ${failureDetails}

    감사합니다. 적극적인 협조 부탁드립니다.

    **작성 가이드**:
    1. 인사말과 도입부를 반드시 포함하십시오.
    2. 'ㅇ' 기호와 줄바꿈을 정확히 유지하십시오.
    3. 허가사항은 전문적인 용어로 요약하고, 실제사항은 구체적인 불합격 사유를 적으십시오.
    4. 조치방법은 안내된 URL, 전화번호, 이메일을 포함하여 친절하게 설명하십시오.
    5. 불필요한 서술 없이 깔끔한 리스트 형식으로 작성하십시오.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "조치 방법을 생성하는 데 실패했습니다. 다시 시도해주세요.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "현재 시스템 부하로 인해 조치 방법을 생성할 수 없습니다. 잠시 후 다시 시도해 주세요.";
  }
};
