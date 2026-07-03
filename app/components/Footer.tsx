import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const year = new Date().getFullYear();
  const base = `/${locale}`;

  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">Rafael Lizarbe</h3>
            <p className="text-sm leading-relaxed">{t("description")}</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">{t("links_title")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`${base}/#sobre`} className="hover:text-cyan-400 transition-colors">{tNav("about")}</Link></li>
              <li><Link href={`${base}/#experiencia`} className="hover:text-cyan-400 transition-colors">{tNav("experience")}</Link></li>
              <li><Link href={`${base}/#contato`} className="hover:text-cyan-400 transition-colors">{tNav("contact")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">{t("legal_title")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={`${base}/privacy-policy`} className="hover:text-cyan-400 transition-colors">{tNav("privacy")}</Link></li>
              <li><Link href={`${base}/terms`} className="hover:text-cyan-400 transition-colors">{tNav("terms")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-xs">
          © {year} Rafael Lizarbe. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
