(() => {
  "use strict";

  // Official Google review URL supplied by the restaurant owner.
  const GOOGLE_REVIEW_URL = "https://g.page/r/CXvdOzqHZ8DeEBM/review";

  const button = document.getElementById("openGoogleReview");
  const status = document.getElementById("reviewStatus");

  if (!button || !status) return;

  try {
    const reviewUrl = new URL(GOOGLE_REVIEW_URL);

    // Only enable a secure Google short review link.
    if (reviewUrl.protocol !== "https:" || reviewUrl.hostname !== "g.page") {
      throw new Error("The Google review URL is not an approved secure destination.");
    }

    button.disabled = false;
    button.setAttribute("aria-describedby", "reviewStatus");
    button.setAttribute("aria-label", "Write a Google review for 7 Senses");

    button.addEventListener("click", () => {
      window.location.assign(reviewUrl.href);
    });

    status.textContent =
      "Select the button to open Google and share your experience. / " +
      "బటన్‌ను నొక్కి Googleలో మీ అభిప్రాయాన్ని పంచుకోండి.";
  } catch (error) {
    button.disabled = true;
    status.textContent =
      "The Google review link could not be verified. Please contact the restaurant team. / " +
      "Google రివ్యూ లింక్‌ను ధృవీకరించలేకపోయాము. దయచేసి రెస్టారెంట్ బృందాన్ని సంప్రదించండి.";
  }
})();
