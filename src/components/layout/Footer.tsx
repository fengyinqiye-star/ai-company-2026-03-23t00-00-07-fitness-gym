import Link from "next/link";
import { navItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-background-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold text-gold tracking-wider mb-4">
              IRON GATE FITNESS
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              都内3店舗（六本木・渋谷・銀座）の完全個室パーソナルトレーニングジム。
              24時間営業で、あなたの目標達成を全力でサポートします。
            </p>
            <div className="flex gap-4">
              {["Instagram", "Twitter", "YouTube"].map((sns) => (
                <a
                  key={sns}
                  href="#"
                  className="text-text-secondary hover:text-gold transition-colors text-sm"
                  aria-label={sns}
                >
                  {sns}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-sm font-bold text-text-primary tracking-wider uppercase mb-4">
              Navigation
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-secondary hover:text-gold transition-colors text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/trial"
                    className="text-gold hover:text-gold-light transition-colors text-sm font-bold"
                  >
                    体験申込
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-heading text-sm font-bold text-text-primary tracking-wider uppercase mb-4">
              Information
            </h4>
            <dl className="space-y-3 text-sm text-text-secondary">
              <div>
                <dt className="text-text-primary font-bold mb-1">営業時間</dt>
                <dd>24時間営業（スタッフ対応: 10:00〜22:00）</dd>
              </div>
              <div>
                <dt className="text-text-primary font-bold mb-1">電話番号</dt>
                <dd>
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-gold transition-colors">
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-text-primary font-bold mb-1">メール</dt>
                <dd>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-text-secondary">
          <p>&copy; {new Date().getFullYear()} IRON GATE FITNESS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
