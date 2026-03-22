/**
 * アニメーション設定のテスト
 * Framer Motionアニメーションの定義を検証
 */
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  staggerContainer,
  viewportConfig,
} from "@/lib/animations";

describe("アニメーション定義", () => {
  describe("fadeInUp", () => {
    it("hidden状態でopacity:0, y:30である", () => {
      expect(fadeInUp.hidden).toEqual({ opacity: 0, y: 30 });
    });

    it("visible状態でopacity:1, y:0である", () => {
      expect(fadeInUp.visible.opacity).toBe(1);
      expect(fadeInUp.visible.y).toBe(0);
    });

    it("transitionが設定されている", () => {
      expect(fadeInUp.visible.transition).toBeDefined();
      expect(fadeInUp.visible.transition.duration).toBeGreaterThan(0);
    });
  });

  describe("fadeInLeft", () => {
    it("hidden状態でopacity:0, x:-30である", () => {
      expect(fadeInLeft.hidden).toEqual({ opacity: 0, x: -30 });
    });

    it("visible状態でopacity:1, x:0である", () => {
      expect(fadeInLeft.visible.opacity).toBe(1);
      expect(fadeInLeft.visible.x).toBe(0);
    });
  });

  describe("fadeInRight", () => {
    it("hidden状態でopacity:0, x:30である", () => {
      expect(fadeInRight.hidden).toEqual({ opacity: 0, x: 30 });
    });

    it("visible状態でopacity:1, x:0である", () => {
      expect(fadeInRight.visible.opacity).toBe(1);
      expect(fadeInRight.visible.x).toBe(0);
    });
  });

  describe("scaleIn", () => {
    it("hidden状態でopacity:0, scale:0.9である", () => {
      expect(scaleIn.hidden).toEqual({ opacity: 0, scale: 0.9 });
    });

    it("visible状態でopacity:1, scale:1である", () => {
      expect(scaleIn.visible.opacity).toBe(1);
      expect(scaleIn.visible.scale).toBe(1);
    });
  });

  describe("staggerContainer", () => {
    it("staggerChildrenが設定されている", () => {
      expect(staggerContainer.visible.transition.staggerChildren).toBeGreaterThan(0);
    });
  });

  describe("viewportConfig", () => {
    it("onceがtrueである", () => {
      expect(viewportConfig.once).toBe(true);
    });

    it("amountが0.2である", () => {
      expect(viewportConfig.amount).toBe(0.2);
    });
  });
});
