// frontend/js/sessions.js
document.addEventListener("DOMContentLoaded", async () => {
  const emptyBox = document.getElementById("sessions-empty");
  const summaryBox = document.getElementById("sessions-summary");
  const sumTests = document.getElementById("sum-tests");
  const sumBugs = document.getElementById("sum-bugs");

  // Detect if any session/run exists
  let hasSession = false;
  try {
    const r = await fetch("/results/results.json", { cache: "no-store" });
    if (r.ok) {
      const j = await r.json();
      const total = j?.metrics?.total_tests || (j?.tests?.length || 0);
        const bugs = j?.summary?.failed || 0;
      alert(bugs)
      if (total > 0) {
        hasSession = true;
        summaryBox.style.display = "block";
        sumTests.textContent = total;
        sumBugs.textContent = bugs;
      }
    }
  } catch (_) {}

  if (!hasSession && localStorage.getItem("qa_has_session") === "1") {
    hasSession = true;
  }
  if (!hasSession) {
    emptyBox.style.display = "block";
  }

  // Bug Found? radio persistence
  const yes = document.getElementById("bug-found-yes");
  const no = document.getElementById("bug-found-no");
  const saved = localStorage.getItem("qa_bug_found"); // "yes" or "no"
  if (saved === "yes") yes.checked = true;
  else if (saved === "no") no.checked = true;
  else no.checked = true; // default

  yes.addEventListener("change", (e) => { if (e.target.checked) localStorage.setItem("qa_bug_found", "yes"); });
  no.addEventListener("change", (e) => { if (e.target.checked) localStorage.setItem("qa_bug_found", "no"); });
});