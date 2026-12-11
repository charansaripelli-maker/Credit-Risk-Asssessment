const $ = (id) => document.getElementById(id);
const form = $("form"), panel = $("result"), button = form.querySelector(".go");
const f = form.elements;
const numeric = ["person_age", "person_income", "person_emp_length", "loan_amnt",
  "loan_int_rate", "loan_percent_income", "cb_person_cred_hist_length"];

const samples = {
  low:  [35, 95000, "MORTGAGE", 10, "HOMEIMPROVEMENT", "A", 8000, 7.5, "", "N", 12],
  high: [22, 18000, "RENT", 0, "MEDICAL", "E", 9000, 17.5, "", "Y", 2],
};

function updateShare() {
  const income = Number(f.person_income.value), amount = Number(f.loan_amnt.value);
  f.loan_percent_income.value = income > 0 && amount > 0 ? (amount / income).toFixed(2) : "";
}

form.addEventListener("input", () => {
  updateShare();
  if (panel.matches(".low, .high")) {
    panel.classList.add("stale");
    $("note").textContent = "Inputs changed. Check risk again.";
  }
});

document.querySelectorAll("[data-sample]").forEach((b) =>
  b.addEventListener("click", () => {
    const fields = [...form.querySelectorAll("input, select")];
    samples[b.dataset.sample].forEach((v, i) => (fields[i].value = v));
    updateShare();
    form.requestSubmit();
  })
);

function gauge(p) {
  $("arc").style.strokeDashoffset = 100 - p * 100;
  $("needle").style.transform = `rotate(${p * 180 - 90}deg)`;
}

function countUp(p) {
  const start = performance.now();
  (function step(now) {
    const t = Math.max(0, Math.min((now - start) / 900, 1));
    $("percent").textContent = (p * 100 * (1 - (1 - t) ** 3)).toFixed(1) + "%";
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  numeric.forEach((k) => (data[k] = Number(data[k])));
  button.disabled = true;
  panel.className = "loading";
  $("verdict").textContent = "Checking";
  $("note").textContent = "The first request can be slow while the server wakes up.";
  try {
    const res = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const out = await res.json();
    panel.className = out.default_prediction ? "high" : "low";
    gauge(out.default_probability);
    countUp(out.default_probability);
    $("mark").style.transform = `rotate(${out.threshold * 180 - 90}deg)`;
    $("verdict").textContent = out.default_prediction ? "High risk" : "Low risk";
    $("note").textContent = `Chance of default. The yellow mark is the ${(out.threshold * 100).toFixed(0)}% cut-off.`;
  } catch (err) {
    panel.className = "";
    gauge(0);
    $("percent").textContent = "0%";
    $("verdict").textContent = "Check failed";
    $("note").textContent = `${err.message}. Check the server logs and try again.`;
  } finally {
    button.disabled = false;
  }
});
