import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

const CONTACT_EMAIL = "rafael.lizarbe95@gmail.com";
const OWNER_NAME = "Rafael Aldo Chuchon Lizarbe";
const APP_NAME = "Serviços Rafael Lizarbe";
const LAST_UPDATED = "24 de junho de 2026";

function HtmlItem({ html }: { html: string }) {
  return <li dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function TermsOfUse() {
  const t = useTranslations("terms");
  const locale = useLocale();
  const base = `/${locale}`;

  const s2Items: string[] = t.raw("s2_items");
  const s3Items: string[] = t.raw("s3_items");
  const s4Items: string[] = t.raw("s4_items");
  const s5P1: string = t.raw("s5_p1");
  const s5Items: string[] = t.raw("s5_items");
  const s7Items: string[] = t.raw("s7_items");
  const s8Items: string[] = t.raw("s8_items");
  const s10Items: string[] = t.raw("s10_items");

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="mb-10">
        <Link href={base} className="text-blue-500 hover:underline text-sm">{t("back")}</Link>
      </div>

      <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">{t("title")}</h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-10">{t("updated")} {LAST_UPDATED}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s1_title")}</h2>
          <p>{t("s1_p1")} <strong>{OWNER_NAME}</strong> {t("s1_p1b")}</p>
          <p className="mt-3">{t("s1_p2")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s2_title")}</h2>
          <p>{t("s2_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s2Items.map((item, i) => <HtmlItem key={i} html={item} />)}
          </ul>
          <p className="mt-3">{t("s2_note")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s3_title")}</h2>
          <p>{t("s3_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s3Items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s4_title")}</h2>
          <p>{t("s4_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s4Items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s5_title")}</h2>
          <p dangerouslySetInnerHTML={{ __html: s5P1 }} />
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s5Items.map((item, i) => <HtmlItem key={i} html={item} />)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s6_title")}</h2>
          <p>{t("s6_p1")} <strong>{OWNER_NAME}</strong> {t("s6_p1b")}</p>
          <p className="mt-3">{t("s6_p2")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s7_title")}</h2>
          <p>{t("s7_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s7Items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p className="mt-3">{t("s7_note")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s8_title")}</h2>
          <p>{t("s8_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s8Items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p className="mt-3">{t("s8_note")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s9_title")}</h2>
          <p>
            {t("s9_p")}{" "}
            <Link href={`${base}/privacy-policy`} className="text-blue-500 hover:underline">
              {t("s9_link")}
            </Link>
            {t("s9_p2")}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s10_title")}</h2>
          <p>{t("s10_intro")}</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            {s10Items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p className="mt-3">{t("s10_note")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s11_title")}</h2>
          <p>{t("s11_p")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s12_title")}</h2>
          <p>{t("s12_p")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">{t("s13_title")}</h2>
          <p>{t("s13_intro")}</p>
          <div className="mt-3 bg-slate-50 dark:bg-slate-800 rounded-lg p-5 border border-slate-200 dark:border-slate-700">
            <p className="font-semibold text-slate-900 dark:text-white">{OWNER_NAME}</p>
            <p>E-mail: <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-500 hover:underline">{CONTACT_EMAIL}</a></p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("s13_service")} {APP_NAME}</p>
          </div>
        </section>

      </div>

      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700 flex gap-6 text-sm text-slate-500 dark:text-slate-400">
        <Link href={base} className="hover:text-blue-500 transition-colors">{t("nav_home")}</Link>
        <Link href={`${base}/privacy-policy`} className="hover:text-blue-500 transition-colors">{t("nav_privacy")}</Link>
      </div>
    </div>
  );
}
