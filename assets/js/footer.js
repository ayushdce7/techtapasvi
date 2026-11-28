


document.addEventListener("DOMContentLoaded", function() {
    const yearSpan = document.getElementById("yr");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }
  });