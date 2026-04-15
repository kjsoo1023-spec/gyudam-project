import request from "supertest";

// Next.js API 라우트를 직접 불러올 수 없으므로,
// dev 서버가 실행 중일 때 localhost를 대상으로 테스트합니다.
const BASE_URL = "http://localhost:3000";

describe("POST /api/translate", () => {
  it("한국어 → 영어 번역 테스트", async () => {
    const res = await request(BASE_URL)
      .post("/api/translate")
      .send({ text: "안녕하세요", direction: "ko-en" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(200);
    expect(res.body.lang).toBe("en");
    expect(res.body.translated).toMatch(/hello/i);
  });

  it("한국어 → 일본어 번역 테스트", async () => {
    const res = await request(BASE_URL)
      .post("/api/translate")
      .send({ text: "안녕하세요", direction: "ko-ja" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(200);
    expect(res.body.lang).toBe("ja");
    expect(res.body.translated).toMatch(/こんにちは/);
  });

  it("한국어 → 중국어 번역 테스트", async () => {
    const res = await request(BASE_URL)
      .post("/api/translate")
      .send({ text: "안녕하세요", direction: "ko-zh" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(200);
    expect(res.body.lang).toBe("zh");
    expect(res.body.translated).toMatch(/你好/);
  });
});
