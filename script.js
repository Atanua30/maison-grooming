const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");
const gallery = document.querySelector(".masonry-gallery");
const galleryButtons = document.querySelectorAll("[data-gallery-direction]");
const backToTopButton = document.querySelector(".back-to-top");
const glowButtons = document.querySelectorAll(".btn, .gallery-arrow, .back-to-top");
let galleryScrollFrame = null;

const getGalleryItems = () => Array.from(gallery.querySelectorAll("img"));

const updateGalleryPadding = () => {
  const firstItem = gallery.querySelector("img");
  if (!firstItem) return;

  const sidePadding = Math.max(0, (gallery.clientWidth - firstItem.getBoundingClientRect().width) / 2);
  gallery.style.setProperty("--gallery-side-padding", `${sidePadding}px`);
};

const updateActiveGalleryItem = () => {
  const galleryRect = gallery.getBoundingClientRect();
  const galleryCenter = galleryRect.left + galleryRect.width / 2;
  const items = getGalleryItems();
  let activeItem = items[0];
  let shortestDistance = Number.POSITIVE_INFINITY;

  items.forEach((item) => {
    const itemRect = item.getBoundingClientRect();
    const itemCenter = itemRect.left + itemRect.width / 2;
    const distance = Math.abs(galleryCenter - itemCenter);

    if (distance < shortestDistance) {
      shortestDistance = distance;
      activeItem = item;
    }
  });

  items.forEach((item) => item.classList.toggle("is-active", item === activeItem));
};

const centerGalleryItem = (item) => {
  if (!item) return;

  item.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center",
  });
};

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const items = getGalleryItems();
    const activeIndex = Math.max(0, items.findIndex((item) => item.classList.contains("is-active")));
    const direction = button.dataset.galleryDirection === "next" ? 1 : -1;
    const nextIndex = Math.min(items.length - 1, Math.max(0, activeIndex + direction));

    centerGalleryItem(items[nextIndex]);
  });
});

gallery.addEventListener("scroll", () => {
  window.cancelAnimationFrame(galleryScrollFrame);
  galleryScrollFrame = window.requestAnimationFrame(updateActiveGalleryItem);
});

window.addEventListener("resize", updateActiveGalleryItem);
window.addEventListener("resize", updateGalleryPadding);
window.addEventListener("load", () => {
  updateGalleryPadding();
  updateActiveGalleryItem();
});
updateGalleryPadding();
updateActiveGalleryItem();

const updateBackToTopVisibility = () => {
  backToTopButton.classList.toggle("is-visible", window.scrollY > 520);
};

window.addEventListener("scroll", updateBackToTopVisibility);
updateBackToTopVisibility();

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

glowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.remove("is-glowing");
    requestAnimationFrame(() => {
      button.classList.add("is-glowing");
      window.setTimeout(() => button.classList.remove("is-glowing"), 420);
    });
  });
});

// Собирает данные формы в обычный объект и имитирует отправку заявки.
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const formData = new FormData(bookingForm);
  const bookingRequest = Object.fromEntries(formData.entries());

  bookingRequest.source = "landing";
  bookingRequest.createdAt = new Date().toISOString();

  console.log("Booking request:", bookingRequest);

  formStatus.textContent = "Заявка собрана и выведена в console.log.";
  bookingForm.reset();
});
