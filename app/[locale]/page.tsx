import { getTranslations, getLocale } from "next-intl/server";
import Link from "next/link";
import { getProjects } from "../../src/lib/projects";
import { getJobs } from "../../src/lib/jobs";
import { getServices } from "../../src/lib/services";

const skillCategories: Record<string, string[]> = {
  "Backend": ["Python", "C#", "Java", "JavaScript", "Django REST", "FastAPI", "Spring Boot", "ASP.NET MVC"],
  "Cloud & DevOps": ["AWS", "Azure", "Oracle OCI", "Terraform", "Docker", "GitHub Actions", "Ansible"],
  "Arquitetura": ["Microsserviços", "APIs REST", "BFF", "ETL / Pipelines", "RAG / Agentes de IA"],
  "Frontend & Dados": ["React", "Angular", "SQL", "Pandas", "Jupyter Notebook", "Power Platform"],
};

export default async function Home() {
  const t = await getTranslations();
  const locale = await getLocale();
  const base = `/${locale}`;

  const projects = await getProjects(locale);
  const jobs = await getJobs(locale);
  const services = await getServices(locale);

  return (
    <>
      {/* Hero — sempre escuro */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-4">
              {t("hero.badge")}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Rafael Aldo<br />Chuchon Lizarbe
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10">
              {t("about.p1")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={`${base}/#freelance`} className="inline-flex items-center justify-center bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-7 py-3 rounded-lg transition-colors">
                {t("hero.cta_hire")}
              </Link>
              <Link href={`${base}/#experiencia`} className="inline-flex items-center justify-center border border-slate-500 hover:border-cyan-400 hover:text-cyan-400 px-7 py-3 rounded-lg transition-colors">
                {t("hero.cta_experience")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="max-w-5xl mx-auto px-4 py-20 bg-slate-50 dark:bg-slate-950">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">{t("about.title")}</h2>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <span className="text-slate-700 dark:text-slate-300">{t("about.location")}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">✉️</span>
              <a href="mailto:rafael.lizarbe95@gmail.com" className="text-blue-500 hover:underline">
                rafael.lizarbe95@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📞</span>
              <a href="tel:+5511976677435" className="text-blue-500 hover:underline">
                (11) 9-7667-7435
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">💼</span>
              <a href="https://www.linkedin.com/in/rafael-aldo" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                linkedin.com/in/rafael-aldo
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🐙</span>
              <a href="https://github.com/rafaelaldolizarbe" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                github.com/rafaelaldolizarbe
              </a>
            </div>
            <div className="flex gap-2 flex-wrap pt-1">
              <span className="text-xs bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200 px-2 py-1 rounded-full font-medium">{t("about.available")}</span>
              <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-full">{t("about.lang_en")}</span>
              <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-full">{t("about.lang_es")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section id="habilidades" className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">{t("skills.title")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skillCategories).map(([category, items]) => (
              <div key={category} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3 text-sm uppercase tracking-wide">{category}</h3>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projetos — cai fora se a API do backend estiver fora do ar (getProjects retorna []) */}
      {projects.length > 0 && (
        <section id="projetos" className="max-w-5xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">{t("nav.projects")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.shortDescription}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experiência */}
      <section id="experiencia" className="max-w-5xl mx-auto px-4 py-20 bg-slate-50 dark:bg-slate-950">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">{t("experience.title")}</h2>
        <div className="space-y-6">
          {jobs.map((exp) => (
            <div
              key={exp.id}
              className={`rounded-xl border p-6 hover:shadow-md transition-shadow ${
                exp.current
                  ? "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">{exp.role}</h3>
                  <span className="text-blue-600 dark:text-blue-400 font-medium text-sm">{exp.company}</span>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-auto ${
                  exp.current
                    ? "bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 font-semibold"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                }`}>
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{t("experience.education_title")}</h3>
          <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-2">{t("experience.education_school")}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t("experience.education_desc")}</p>
        </div>
      </section>

      {/* Freelance */}
      <section id="freelance" className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{t("freelance.title")}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-2xl">{t("freelance.subtitle")}</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato — sempre escuro */}
      <section id="contato" className="bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("contact.title")}</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">{t("contact.subtitle")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:rafael.lizarbe95@gmail.com" className="inline-flex items-center justify-center bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-8 py-4 rounded-lg transition-colors">
              rafael.lizarbe95@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/rafael-aldo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center border border-slate-500 hover:border-cyan-400 hover:text-cyan-400 px-8 py-4 rounded-lg transition-colors">
              LinkedIn
            </a>
            <a href="https://wa.me/5511983028543" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-8 py-4 rounded-lg transition-colors">
              WhatsApp
            </a>
          </div>
          <div className="mt-8 text-slate-400 text-sm">
            {t("contact.legal_prefix")}{" "}
            <Link href={`${base}/privacy-policy`} className="text-cyan-400 hover:underline">{t("contact.privacy_link")}</Link>
            {" · "}
            <Link href={`${base}/terms`} className="text-cyan-400 hover:underline">{t("contact.terms_link")}</Link>
            {" "}{t("contact.legal_suffix")}
          </div>
        </div>
      </section>
    </>
  );
}
