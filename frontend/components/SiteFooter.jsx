import React from "react";
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div />
          <div className="footer-social">
            <span>{"تابعنا على السوشيال ميديا"}</span>
            <div className="social-icons">
              <a
                href="https://www.tiktok.com/@edgeacademy0?is_from_webapp=1&amp;sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابع EDGE Academy على تيك توك"
                title="تيك توك"
              >
                <i className="fab fa-tiktok" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/edgeacademy0?fqnt=amw2Y2s2ZGhqMmJx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابع EDGE Academy على إنستجرام"
                title="إنستجرام"
              >
                <i className="fab fa-instagram" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61594299283085&amp;sk=grid"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابع EDGE Academy على فيسبوك"
                title="فيسبوك"
              >
                <i className="fab fa-facebook-f" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <hr className="footer-line" />
        <div
          className="footer-bottom"
          style={{ justifyContent: "center", textAlign: "center" }}
        >
          <div className="footer-info">
            <p>
              {"© 2026 EDGE Academy. جميع الحقوق محفوظة. تطوير "}
              <a
                href="https://www.facebook.com/share/19P6ZMcvw1/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--primary-red)",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                {"ENG/Zeyad Mohamed"}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
