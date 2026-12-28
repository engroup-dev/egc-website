import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

/** A paragraph, or a list of points. */
type Block = string | string[];
interface Section {
  title: string;
  body: Block[];
}

const EMAIL = "info@engroup.ly";
const PHONE = "+218916517020";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  return { title: `${t("title")} | EGC`, description: t("intro") };
}

// The stores and the clients' app link here: keep the address (/ar/privacy,
// /en/privacy), and keep the text true to what the app does.
export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const sections = t.raw("sections") as Section[];

  return (
    <main className="min-h-screen bg-white pt-10">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">{t("title")}</h1>
          <p className="mt-2 text-sm text-gray-500">{t("updated")}</p>
          <p className="mt-4 leading-relaxed text-gray-700">{t("intro")}</p>
        </header>

        {sections.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900">
              {section.title}
            </h2>
            {section.body.map((block, i) =>
              Array.isArray(block) ? (
                <ul
                  key={i}
                  className="mt-3 list-disc space-y-2 ps-6 leading-relaxed text-gray-700"
                >
                  {block.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="mt-3 leading-relaxed text-gray-700">
                  {block}
                </p>
              ),
            )}
          </section>
        ))}

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900">
            {t("contact.title")}
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700">
            {t("contact.text")}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium">
            <a className="text-blue-600 hover:underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a
              className="text-blue-600 hover:underline"
              href={`tel:${PHONE}`}
              dir="ltr"
            >
              {PHONE}
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
