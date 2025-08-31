document.getElementById("paymentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("success").classList.add("hidden");

  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("success").classList.remove("hidden");
  }, 2000);
});
