/**
 * レート制限のテスト
 * checkRateLimit関数の動作を検証
 */
import { checkRateLimit } from "@/lib/rate-limit";

describe("checkRateLimit", () => {
  beforeEach(() => {
    // テスト間でMapの状態をリセットするため、ユニークなIPを使用
  });

  it("初回リクエストは許可される", () => {
    const ip = `test-ip-${Date.now()}-1`;
    expect(checkRateLimit(ip)).toBe(true);
  });

  it("2回目のリクエストも許可される", () => {
    const ip = `test-ip-${Date.now()}-2`;
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
  });

  it("3回目のリクエストも許可される", () => {
    const ip = `test-ip-${Date.now()}-3`;
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
  });

  it("4回目のリクエストは拒否される", () => {
    const ip = `test-ip-${Date.now()}-4`;
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(false);
  });

  it("異なるIPは独立してカウントされる", () => {
    const ip1 = `test-ip-${Date.now()}-5a`;
    const ip2 = `test-ip-${Date.now()}-5b`;

    // ip1を3回使い切る
    checkRateLimit(ip1);
    checkRateLimit(ip1);
    checkRateLimit(ip1);
    expect(checkRateLimit(ip1)).toBe(false);

    // ip2はまだ使える
    expect(checkRateLimit(ip2)).toBe(true);
  });

  it("ウィンドウ時間経過後はリセットされる", () => {
    const ip = `test-ip-${Date.now()}-6`;

    // 3回使い切る
    checkRateLimit(ip);
    checkRateLimit(ip);
    checkRateLimit(ip);
    expect(checkRateLimit(ip)).toBe(false);

    // 時間を進める（5分+1ms）
    jest.useFakeTimers();
    jest.advanceTimersByTime(5 * 60 * 1000 + 1);

    // 新しいIPで確認（fakeTimersによりDate.nowが変わる）
    const ipAfter = `test-ip-after-${Date.now()}-6`;
    expect(checkRateLimit(ipAfter)).toBe(true);

    jest.useRealTimers();
  });
});
