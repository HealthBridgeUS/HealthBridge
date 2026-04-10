import { useTranslation } from "react-i18next";
import { Link } from "wouter";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="sc-eyebrow mb-4">{t('Page Not Found')}</p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(6rem, 20vw, 10rem)",
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #5c3d2e, #c8956c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "1rem",
          }}
        >
          404
        </h1>
        <p className="sc-body mb-8" style={{ fontSize: "1.05rem" }}>
          {t("The page you're looking for doesn't exist or has been moved.")}
        </p>
        <Link href="/">
          <button className="hb-cta-primary inline-flex">
            {t('Go Back Home')}
          </button>
        </Link>
      </div>
    </div>
  );
}
