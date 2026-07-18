const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");
const serviceSelect = document.querySelector("#service");
const careQuiz = document.querySelector("#careQuiz");
const careResultTitle = document.querySelector("#careResultTitle");
const careResultPrice = document.querySelector("#careResultPrice");
const careResultFrequency = document.querySelector("#careResultFrequency");
const careResultDescription = document.querySelector("#careResultDescription");
const applyCareRecommendation = document.querySelector("#applyCareRecommendation");
const gallery = document.querySelector(".masonry-gallery");
const galleryButtons = document.querySelectorAll("[data-gallery-direction]");
const backToTopButton = document.querySelector(".back-to-top");
const glowButtons = document.querySelectorAll(".btn, .gallery-arrow, .back-to-top");
let galleryScrollFrame = null;
let activeCareRecommendation = null;

const careRecommendations = {
  hygiene: {
    service: "Комплексный груминг",
    price: "от 4 500 ₽",
    frequency: "1 раз в 4-6 недель",
    description: "Подойдет для регулярного ухода, обновления формы и поддержания шерсти в безупречном состоянии.",
  },
  haircut: {
    service: "Комплексный груминг",
    price: "от 4 500 ₽",
    frequency: "1 раз в 5-7 недель",
    description: "Оптимален, если нужно сохранить породный силуэт, аккуратный контур и легкость ежедневного ухода.",
  },
  spa: {
    service: "SPA-уход",
    price: "от 6 500 ₽",
    frequency: "1 раз в 3-4 недели",
    description: "Рекомендуем для мягкости, блеска и восстановления шерсти с премиальной косметикой и деликатным ритуалом.",
  },
  event: {
    service: "Экспресс-уход",
    price: "от 2 500 ₽",
    frequency: "за 1-2 дня до события",
    description: "Быстрый способ освежить образ питомца перед съемкой, визитом, поездкой или важным мероприятием.",
  },
  cat: {
    service: "Груминг кошек",
    price: "от 5 000 ₽",
    frequency: "1 раз в 6-8 недель",
    description: "Деликатный уход без лишнего стресса: вычесывание, гигиена и работа с шерстью с учетом характера кошки.",
  },
  intensive: {
    service: "SPA-уход",
    price: "от 6 500 ₽",
    frequency: "1 раз в 3-5 недель",
    description: "Подойдет при длинной шерсти, активной линьке или колтунах: мягкое распутывание, питание и восстановление.",
  },
};

const getSelectedQuizValue = (name) => careQuiz.querySelector(`input[name="${name}"]:checked`)?.value;

const chooseCareRecommendation = () => {
  const petType = getSelectedQuizValue("petType");
  const coatType = getSelectedQuizValue("coatType");
  const visitGoal = getSelectedQuizValue("visitGoal");

  if (petType === "cat") return careRecommendations.cat;
  if (visitGoal === "spa") return careRecommendations.spa;
  if (visitGoal === "event") return careRecommendations.event;
  if (coatType === "long" || coatType === "shedding" || coatType === "mats") return careRecommendations.intensive;

  return careRecommendations[visitGoal] || careRecommendations.hygiene;
};

const updateCareRecommendation = () => {
  activeCareRecommendation = chooseCareRecommendation();

  careResultTitle.textContent = activeCareRecommendation.service;
  careResultPrice.textContent = activeCareRecommendation.price;
  careResultFrequency.textContent = activeCareRecommendation.frequency;
  careResultDescription.textContent = activeCareRecommendation.description;
};

const selectServiceByName = (serviceName) => {
  const option = Array.from(serviceSelect.options).find((item) => {
    const optionText = item.textContent.trim();
    return item.value === serviceName || optionText === serviceName;
  });

  if (option) {
    serviceSelect.value = option.value;
  }
};

careQuiz.addEventListener("change", updateCareRecommendation);

applyCareRecommendation.addEventListener("click", () => {
  if (!activeCareRecommendation) updateCareRecommendation();

  selectServiceByName(activeCareRecommendation.service);
  document.querySelector("#booking").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  window.setTimeout(() => serviceSelect.focus(), 520);
});

updateCareRecommendation();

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
