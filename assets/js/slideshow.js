ocument.addEventListener("DOMContentLoaded", () => {
  // Espera 500ms para garantir que as seções carreguem
  setTimeout(() => {
    const slideshows = document.querySelectorAll(".image-slide");

    slideshows.forEach(slideshow => {
      let index = 0;
      const slides = slideshow.querySelectorAll(".slide");

      function showSlides() {
        slides.forEach(s => s.style.display = "none");
        index++;
        if (index > slides.length) index = 1;
        slides[index - 1].style.display = "block";
        setTimeout(showSlides, 1000);
      }

      showSlides();
    });
  }, 500); 
});
