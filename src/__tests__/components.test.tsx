/**
 * 主要コンポーネントのレンダリングテスト
 * Button, SectionHeading, PricingCard, Footer, Header のレンダリングを検証
 */

/* eslint-disable react/display-name */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

// framer-motion をモック
jest.mock("framer-motion", () => {
  const React = require("react");
  return {
    motion: new Proxy(
      {},
      {
        get: (_target: unknown, prop: string) => {
          return React.forwardRef(
            (props: Record<string, unknown>, ref: React.Ref<HTMLElement>) => {
              const {
                initial: _initial,
                animate: _animate,
                exit: _exit,
                variants: _variants,
                transition: _transition,
                whileInView: _whileInView,
                viewport: _viewport,
                whileHover: _whileHover,
                whileTap: _whileTap,
                custom: _custom,
                ...rest
              } = props;
              return React.createElement(prop, { ...rest, ref });
            }
          );
        },
      }
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useReducedMotion: () => true,
  };
});

// next/link をモック
jest.mock("next/link", () => {
  const React = require("react");
  return {
    __esModule: true,
    default: ({
      children,
      href,
      ...rest
    }: {
      children: React.ReactNode;
      href: string;
      [key: string]: unknown;
    }) => React.createElement("a", { href, ...rest }, children),
  };
});

// next/font/google をモック
jest.mock("next/font/google", () => ({
  Montserrat: () => ({ variable: "mock-montserrat" }),
  Noto_Sans_JP: () => ({ variable: "mock-noto-sans-jp" }),
}));

import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/sections/PricingCard";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Accordion from "@/components/ui/Accordion";
import Badge from "@/components/ui/Badge";

describe("Button", () => {
  it("childrenが正しくレンダリングされる", () => {
    render(<Button>クリック</Button>);
    expect(screen.getByText("クリック")).toBeInTheDocument();
  });

  it("hrefが指定された場合リンクとしてレンダリングされる", () => {
    render(<Button href="/trial">申込</Button>);
    const link = screen.getByText("申込");
    expect(link.closest("a")).toHaveAttribute("href", "/trial");
  });

  it("hrefがない場合buttonとしてレンダリングされる", () => {
    render(<Button>送信</Button>);
    expect(screen.getByRole("button", { name: "送信" })).toBeInTheDocument();
  });

  it("onClickが呼ばれる", () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>クリック</Button>);
    fireEvent.click(screen.getByText("クリック"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabledの場合opacity-50クラスが付与される", () => {
    render(<Button disabled>無効</Button>);
    const button = screen.getByRole("button", { name: "無効" });
    expect(button).toBeDisabled();
    expect(button.className).toContain("opacity-50");
  });

  it("variant=secondaryのスタイルが適用される", () => {
    render(<Button variant="secondary">Secondary</Button>);
    const button = screen.getByRole("button", { name: "Secondary" });
    expect(button.className).toContain("border-gold");
  });

  it("variant=ghostのスタイルが適用される", () => {
    render(<Button variant="ghost">Ghost</Button>);
    const button = screen.getByRole("button", { name: "Ghost" });
    expect(button.className).toContain("text-text-secondary");
  });

  it("size=lgのスタイルが適用される", () => {
    render(<Button size="lg">Large</Button>);
    const button = screen.getByRole("button", { name: "Large" });
    expect(button.className).toContain("px-8");
  });

  it("type=submitが設定できる", () => {
    render(<Button type="submit">送信</Button>);
    const button = screen.getByRole("button", { name: "送信" });
    expect(button).toHaveAttribute("type", "submit");
  });
});

describe("SectionHeading", () => {
  it("タイトルがレンダリングされる", () => {
    render(<SectionHeading title="PROGRAMS" />);
    expect(screen.getByText("PROGRAMS")).toBeInTheDocument();
  });

  it("サブタイトルがレンダリングされる", () => {
    render(
      <SectionHeading title="PROGRAMS" subtitle="プログラム紹介" />
    );
    expect(screen.getByText("プログラム紹介")).toBeInTheDocument();
  });

  it("サブタイトルが未指定の場合は表示されない", () => {
    const { container } = render(
      <SectionHeading title="PROGRAMS" />
    );
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs).toHaveLength(0);
  });

  it("align=leftの場合text-leftクラスが付与される", () => {
    const { container } = render(
      <SectionHeading title="TEST" align="left" />
    );
    expect(container.firstChild).toHaveClass("text-left");
  });

  it("align=centerがデフォルト", () => {
    const { container } = render(<SectionHeading title="TEST" />);
    expect(container.firstChild).toHaveClass("text-center");
  });
});

describe("Badge", () => {
  it("childrenが正しくレンダリングされる", () => {
    render(<Badge>RECOMMENDED</Badge>);
    expect(screen.getByText("RECOMMENDED")).toBeInTheDocument();
  });
});

describe("PricingCard", () => {
  const basePlan = {
    id: "monthly",
    name: "月額プラン",
    type: "monthly" as const,
    price: 30000,
    priceLabel: "\\30,000/月",
    features: ["パーソナルトレーニング", "食事指導"],
    recommended: false,
    targetAudience: "継続的に通いたい方",
  };

  it("プラン名がレンダリングされる", () => {
    render(<PricingCard plan={basePlan} />);
    expect(screen.getByText("月額プラン")).toBeInTheDocument();
  });

  it("価格が表示される", () => {
    render(<PricingCard plan={basePlan} />);
    expect(screen.getByText("\\30,000/月")).toBeInTheDocument();
  });

  it("特徴一覧が表示される", () => {
    render(<PricingCard plan={basePlan} />);
    expect(screen.getByText("パーソナルトレーニング")).toBeInTheDocument();
    expect(screen.getByText("食事指導")).toBeInTheDocument();
  });

  it("ターゲットオーディエンスが表示される", () => {
    render(<PricingCard plan={basePlan} />);
    expect(screen.getByText("継続的に通いたい方")).toBeInTheDocument();
  });

  it("推奨プランの場合RECOMMENDEDバッジが表示される", () => {
    render(<PricingCard plan={{ ...basePlan, recommended: true }} />);
    expect(screen.getByText("RECOMMENDED")).toBeInTheDocument();
  });

  it("推奨でないプランの場合バッジが表示されない", () => {
    render(<PricingCard plan={basePlan} />);
    expect(screen.queryByText("RECOMMENDED")).not.toBeInTheDocument();
  });

  it("補足事項がある場合表示される", () => {
    render(
      <PricingCard plan={{ ...basePlan, note: "入会金別途" }} />
    );
    expect(screen.getByText(/入会金別途/)).toBeInTheDocument();
  });

  it("体験申込へのリンクが存在する", () => {
    render(<PricingCard plan={basePlan} />);
    const link = screen.getByText("まずは体験から");
    expect(link.closest("a")).toHaveAttribute("href", "/trial");
  });

  it("trialプランの場合ボタンテキストが異なる", () => {
    render(
      <PricingCard
        plan={{ ...basePlan, type: "trial", id: "trial", name: "体験コース" }}
      />
    );
    expect(screen.getByText("体験を申し込む")).toBeInTheDocument();
  });
});

describe("Header", () => {
  it("ロゴが表示される", () => {
    render(<Header />);
    expect(screen.getByText("IRON GATE FITNESS")).toBeInTheDocument();
  });

  it("体験申込ボタンが表示される", () => {
    render(<Header />);
    const trialLinks = screen.getAllByText("体験申込");
    expect(trialLinks.length).toBeGreaterThanOrEqual(1);
  });

  it("ハンバーガーメニューボタンが存在する", () => {
    render(<Header />);
    const button = screen.getByLabelText("メニューを開く");
    expect(button).toBeInTheDocument();
  });

  it("ハンバーガーメニュークリックでaria-expandedが変わる", () => {
    render(<Header />);
    const button = screen.getByLabelText("メニューを開く");
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Footer", () => {
  it("IRON GATE FITNESSが表示される", () => {
    render(<Footer />);
    expect(screen.getByText("IRON GATE FITNESS")).toBeInTheDocument();
  });

  it("営業時間が表示される", () => {
    render(<Footer />);
    const matches = screen.getAllByText(/24時間営業/);
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it("SNSリンクが表示される", () => {
    render(<Footer />);
    expect(screen.getByText("Instagram")).toBeInTheDocument();
    expect(screen.getByText("Twitter")).toBeInTheDocument();
    expect(screen.getByText("YouTube")).toBeInTheDocument();
  });

  it("ナビゲーションリンクが全て表示される", () => {
    render(<Footer />);
    expect(screen.getByText("ホーム")).toBeInTheDocument();
    expect(screen.getByText("プログラム")).toBeInTheDocument();
    expect(screen.getByText("トレーナー")).toBeInTheDocument();
    expect(screen.getByText("料金")).toBeInTheDocument();
    expect(screen.getByText("店舗案内")).toBeInTheDocument();
    expect(screen.getByText("実績")).toBeInTheDocument();
    expect(screen.getByText("FAQ")).toBeInTheDocument();
  });

  it("コピーライトが表示される", () => {
    render(<Footer />);
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument();
  });

  it("フッターナビゲーションにaria-labelがある", () => {
    render(<Footer />);
    expect(screen.getByLabelText("Footer navigation")).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  const items = [
    { id: "1", title: "質問1", content: "回答1" },
    { id: "2", title: "質問2", content: "回答2" },
  ];

  it("質問タイトルが表示される", () => {
    render(<Accordion items={items} />);
    expect(screen.getByText("質問1")).toBeInTheDocument();
    expect(screen.getByText("質問2")).toBeInTheDocument();
  });

  it("初期状態では回答が表示されない", () => {
    render(<Accordion items={items} />);
    expect(screen.queryByText("回答1")).not.toBeInTheDocument();
  });

  it("質問クリックで回答が表示される", () => {
    render(<Accordion items={items} />);
    fireEvent.click(screen.getByText("質問1"));
    expect(screen.getByText("回答1")).toBeInTheDocument();
  });

  it("同じ質問を再クリックで回答が非表示になる", () => {
    render(<Accordion items={items} />);
    fireEvent.click(screen.getByText("質問1"));
    expect(screen.getByText("回答1")).toBeInTheDocument();
    fireEvent.click(screen.getByText("質問1"));
    expect(screen.queryByText("回答1")).not.toBeInTheDocument();
  });

  it("別の質問をクリックすると前の回答が閉じる", () => {
    render(<Accordion items={items} />);
    fireEvent.click(screen.getByText("質問1"));
    expect(screen.getByText("回答1")).toBeInTheDocument();
    fireEvent.click(screen.getByText("質問2"));
    expect(screen.queryByText("回答1")).not.toBeInTheDocument();
    expect(screen.getByText("回答2")).toBeInTheDocument();
  });

  it("aria-expandedが正しく設定される", () => {
    render(<Accordion items={items} />);
    const button1 = screen.getByText("質問1").closest("button");
    expect(button1).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button1!);
    expect(button1).toHaveAttribute("aria-expanded", "true");
  });
});
