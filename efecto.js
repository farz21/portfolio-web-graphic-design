document.addEventListener("DOMContentLoaded", function() {
  const videoWrappers = document.querySelectorAll(".video-wrapper");

  videoWrappers.forEach(wrapper => {
    const video = wrapper.querySelector(".project-video");
    const playButton = wrapper.querySelector(".play-button");

    const toggleVideo = () => {
      if (video.paused) {
        video.play();
        video.setAttribute("controls", "");
      } else {
        video.pause();
        video.removeAttribute("controls");
      }
      playButton.style.display = video.paused ? "block" : "none";
    };

    // Click en wrapper o en el botón
    wrapper.addEventListener("click", toggleVideo);
    playButton.addEventListener("click", (e) => {
      e.stopPropagation(); // que no se dispare dos veces
      toggleVideo();
    });

    // Inicial
    playButton.style.display = "block";

    // Ocultar botón al reproducir
    video.addEventListener("play", () => { playButton.style.display = "none"; });
    video.addEventListener("pause", () => { playButton.style.display = "block"; });
  });
});
// --- EFECTO VISOR DE IMÁGENES (LIGHTBOX) ---
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-img");
  const closeModal = document.querySelector(".close-modal");
  
  // Selecciona todas las imágenes de proyectos y certificados
  const images = document.querySelectorAll(".project-file, .certificate-img");

  images.forEach(img => {
    img.addEventListener("click", function() {
      modal.style.display = "block";
      modalImg.src = this.src;
    });
  });

  // Cerrar al hacer clic en la 'X'
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Cerrar al hacer clic fuera de la imagen
  modal.addEventListener("click", function(e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // Cerrar presionando la tecla Escape
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && modal.style.display === "block") {
      modal.style.display = "none";
    }
  });