const emailInput = document.getElementById("email");
const code = document.getElementById("code");
const submitBtn = document.getElementById("submitBtn");
const choicesContainer = document.getElementById("choicesContainer");

// ================= ENABLE BUTTON WHEN FIELDS FILLED =================
function validateForm() {
  submitBtn.disabled = !(emailInput.value.trim() && code.value.trim());
}

// Run on input
emailInput.addEventListener("input", validateForm);
code.addEventListener("input", validateForm);

// Initialize
validateForm();

// ================= FORM SUBMIT =================
document.getElementById("onboardingForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  submitBtn.disabled = true;

  const data = {
    email: emailInput.value.trim(),
    code: code.value.trim()
  };

  try {
    const response = await fetch(
      "https://default604566729c2a44a3b67843fd61ec46.20.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/87905ee02b1a4ae096598c36b526304b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=ai_kH-05UubY3ZNqbDcWa5pvAZXm3sfoVOWT3ChYXBg",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }
    );

    // Check if response is ok
    if (!response.ok) throw new Error(`Server error: ${response.status}`);

    alert("Mail sent successfully!");
    this.reset();
    if (choicesContainer) choicesContainer.style.display = "none";

    // Disable button again until fields filled
    validateForm();

  } catch (err) {
    console.error(err);
    alert("Submission failed: " + err.message);
    validateForm();
  }
});