import { useTranslation } from "react-i18next";

const items = [
  "3,000+ Clinics Nationwide",
  "AI-Powered Healthcare Chat",
  "18 Languages Supported",
  "Insurance Coverage Quiz",
  "55+ Insurance Providers",
  "Native iOS App",
  "Full Offline Mode",
  "Push Notifications",
  "Community Events",
  "Free to Use",
  "Real-Time Clinic Search",
  "Multilingual Resources",
];

export default function FeatureTicker() {
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        background: "#2d1810",
        overflow: "hidden",
        height: "36px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        zIndex: 51,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          animation: "hb-ticker 40s linear infinite",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              color: "rgba(245, 235, 224, 0.88)",
              fontSize: "11.5px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              paddingRight: "0",
            }}
          >
            {item}
            <span
              style={{
                color: "#c8956c",
                margin: "0 1.5rem",
                fontSize: "10px",
              }}
            >
              ◆
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes hb-ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
