const form = document.getElementById("leadForm");
const msg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const leadData = {
    name: document.getElementById("name").value,
    mobile: document.getElementById("mobile").value,
    email: document.getElementById("email").value,
    qualification: document.getElementById("qualification").value,
    status: document.getElementById("status").value,
    source: document.getElementById("source").value,
    message: document.getElementById("message").value
  };

  msg.innerText = "Submitting...";

  fetch("https://script.google.com/macros/s/AKfycbzu7NX1kWqhKqMtus6ec_w0V6gFe2Z0RWLBH6rBtVKymwK3EXvDePLjfVu-JwM-pc08aA/exec", {
    method: "POST",
    body: JSON.stringify(leadData)
  })
  .then(() => {
    msg.innerText = "🎉 Thank you! Our team will contact you shortly.";
    form.reset();
  })
  .catch(() => {
    msg.innerText = "❌ Error! Please try again.";
  });
});