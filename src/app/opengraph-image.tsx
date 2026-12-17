import { ImageResponse } from "next/og";

export const alt = "MolyStudy — Chinh phục CSCA, Mở lối du học Trung Quốc";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #011337 0%, #0b2a6b 65%, #123b8f 100%)",
          padding: "64px 72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "#ff7900",
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            M
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: "34px", fontWeight: 900 }}>
              <span>moly</span>
              <span style={{ color: "#ff7900" }}>study</span>
            </div>
            <div style={{ fontSize: "14px", letterSpacing: "2px", color: "#cbd5e1" }}>
              LUYỆN THI CSCA BÀI BẢN
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.24)",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            HỌC ONLINE CÙNG GIÁO VIÊN • LUYỆN ĐỀ CSCA
          </div>
          <div style={{ fontSize: "64px", fontWeight: 900, lineHeight: 1.15 }}>
            Chinh phục CSCA. Mở lối tương lai.
          </div>
          <div style={{ fontSize: "26px", color: "#dce7fa", lineHeight: 1.4 }}>
            Toán • Vật lý • Hóa học • Tiếng Trung CSCA — Hệ sinh thái học tập MolyCSCA &amp; MolyCourse
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#f5b700",
            fontWeight: 700,
          }}
        >
          <span>molycsca.com • molycourse.online</span>
          <span style={{ color: "#ffffff" }}>Hotline / Zalo: 0812 352 005</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
