document.addEventListener("DOMContentLoaded", () => {
  const homePage = document.getElementById("home-page");
  if (!homePage) return;

  document.getElementById("submit-url").onclick = async () => {
    const url = document.getElementById("url-input").value;
    let output = document.getElementById("test-output");
    output.innerText = "Running tests...";

    let res = await fetch("http://localhost:3000/run-tests", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({base_url: url})
    });
    let data = await res.json();
    output.innerText = "Tests finished.\n" + JSON.stringify(data, null, 2);
  };
});

// add near the top after grabbing elements:
const statusEl = document.getElementById("home-status");

// inside submit handler, before calling API:
statusEl.classList.remove("hidden");

// in both catch and finally blocks, hide it:
statusEl.classList.add("hidden");

// after data is received successfully:
localStorage.setItem("qa_has_session", "1");