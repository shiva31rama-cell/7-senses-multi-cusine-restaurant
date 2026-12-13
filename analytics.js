/* 7 Senses GA4 interaction events.
 * These events measure a visitor tapping a contact link; they do not prove
 * that a phone call connected or a WhatsApp message was sent.
 */
(function () {
  "use strict";
  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && typeof target.closest === "function"
      ? target.closest("a[href]")
      : null;
    if (!link || typeof window.gtag !== "function") return;
    var href = link.getAttribute("href") || "";
    var params = {
      link_url: link.href,
      link_text: (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100),
      page_path: window.location.pathname
    };
    if (/^tel:/i.test(href)) {
      window.gtag("event", "phone_click", params);
      return;
    }
    if (/^https?:\/\/(?:wa\.me|(?:api|web)\.whatsapp\.com)\//i.test(href)) {
      window.gtag("event", "whatsapp_click", params);
      return;
    }
    if (/^mailto:/i.test(href)) window.gtag("event", "email_click", params);
  });
})();
