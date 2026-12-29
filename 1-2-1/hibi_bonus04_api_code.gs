function testHibiGeminiAPI() {

  const apiKey = PropertiesService
    .getScriptProperties()
    .getProperty("GEMINI_API_KEY");

  if (!apiKey) {
    throw new Error("API Key가 설정되지 않았습니다.");
  }

  const model = "gemini-3.5-flash-lite";

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/"
    + model + ":generateContent";

  const prompt =
    "HIBI는 외국인 여행객에게 서울의 일상적인 장소와 " +
    "현지 체험을 추천하는 여행 서비스입니다. " +
    "살아보듯, 여행하다라는 브랜드 슬로건에 어울리는 " +
    "한국어 광고 문구를 3개 작성해 주세요.";

  const payload = {
    contents: [{
      parts: [{
        text: prompt
      }]
    }]
  };

  const options = {
    method: "post",
    contentType: "application/json",
    headers: {
      "x-goog-api-key": apiKey
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  Logger.log("요청 모델: " + model);
  Logger.log("입력 프롬프트: " + prompt);

  const response = UrlFetchApp.fetch(url, options);

  Logger.log("HTTP 상태 코드: " + response.getResponseCode());
  Logger.log("API 응답: " + response.getContentText());

}