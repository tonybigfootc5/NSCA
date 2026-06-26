const applyForm = document.getElementById("applyForm");
const formStatus = document.getElementById("formStatus");

if (applyForm && formStatus) {
  applyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(applyForm);
    const name = (formData.get("name") || "").toString().trim();
    const program = (formData.get("program") || "").toString().trim();

    formStatus.textContent = `Thanks${name ? `, ${name}` : ""}. Your interest in ${
      program || "the program"
    } has been captured for this front-end demo.`;

    applyForm.reset();
  });
}
