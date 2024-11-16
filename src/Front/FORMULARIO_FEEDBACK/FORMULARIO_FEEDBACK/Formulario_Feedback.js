document.addEventListener("DOMContentLoaded", () => {
    const starsContainers = document.querySelectorAll(".stars");
  
    starsContainers.forEach((container) => {
      const ratingName = container.getAttribute("data-name");
  
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        star.setAttribute("data-value", i);
  
        star.addEventListener("click", () => {
          setRating(container, i);
        });
  
        container.appendChild(star);
      }
    });
  
    function setRating(container, value) {
      const stars = container.querySelectorAll("span");
      stars.forEach((star, index) => {
        if (index < value) {
          star.classList.add("active");
        } else {
          star.classList.remove("active");
        }
      });
    }
  });