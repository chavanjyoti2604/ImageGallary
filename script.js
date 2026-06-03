const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const imageTitle = document.getElementById("image-title");
const imageDescription = document.getElementById("image-description");

const closeBtn = document.querySelector(".close");

/* Open Lightbox */

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

        imageTitle.textContent = image.dataset.title;

        imageDescription.textContent = image.dataset.description;
    });

});

/* Close using X button */

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

    imageTitle.textContent = "";
    imageDescription.textContent = "";
});

/* Close when clicking outside image */

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

        imageTitle.textContent = "";
        imageDescription.textContent = "";
    }
});