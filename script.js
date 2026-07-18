const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");
const serviceSelect = document.querySelector("#service");
const appointmentDateInput = document.querySelector("#appointmentDate");
const appointmentTimeInput = document.querySelector("#appointmentTime");
const appointmentDateTrigger = document.querySelector("#appointmentDateTrigger");
const appointmentDateLabel = document.querySelector("#appointmentDateLabel");
const appointmentTimeTrigger = document.querySelector("#appointmentTimeTrigger");
const appointmentTimeLabel = document.querySelector("#appointmentTimeLabel");
const calendarPopover = document.querySelector("#calendarPopover");
const calendarTitle = document.querySelector("#calendarTitle");
const calendarGrid = document.querySelector("#calendarGrid");
const timePopover = document.querySelector("#timePopover");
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
let minimumBookingDate = "";
let calendarViewDate = new Date();

const formatDateValue = (date) => {
  const timezoneOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10);
};

const formatDateLabel = (date) => date.toLocaleDateString("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const getPicker = (element) => element.closest(".custom-picker");

const closePickers = () => {
  document.querySelectorAll(".custom-picker.is-open").forEach((picker) => {
    picker.classList.remove("is-open");
    picker.querySelector(".picker-trigger")?.setAttribute("aria-expanded", "false");
  });
};

const togglePicker = (picker) => {
  const isOpen = picker.classList.contains("is-open");

  closePickers();
  picker.classList.toggle("is-open", !isOpen);
  picker.querySelector(".picker-trigger")?.setAttribute("aria-expanded", String(!isOpen));
};

const setMinimumBookingDate = () => {
  const today = new Date();

  today.setHours(0, 0, 0, 0);
  minimumBookingDate = formatDateValue(today);
  calendarViewDate = new Date(today.getFullYear(), today.getMonth(), 1);
};

const populateAppointmentTimes = () => {
  const startMinutes = 10 * 60;
  const endMinutes = 20 * 60 + 30;

  for (let minutes = startMinutes; minutes <= endMinutes; minutes += 30) {
    const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
    const mins = String(minutes % 60).padStart(2, "0");
    const time = `${hours}:${mins}`;
    const option = document.createElement("button");

    option.type = "button";
    option.className = "time-option";
    option.setAttribute("role", "option");
    option.value = time;
    option.textContent = time;
    option.addEventListener("click", () => {
      appointmentTimeInput.value = time;
      appointmentTimeLabel.textContent = time;
      appointmentTimeTrigger.classList.remove("is-placeholder");

      timePopover.querySelectorAll(".time-option").forEach((item) => {
        item.classList.toggle("is-selected", item.value === time);
        item.setAttribute("aria-selected", String(item.value === time));
      });

      closePickers();
    });

    timePopover.append(option);
  }
};

setMinimumBookingDate();
populateAppointmentTimes();

const renderCalendar = () => {
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;
  const todayValue = minimumBookingDate;

  calendarTitle.textContent = firstDay.toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });
  calendarGrid.textContent = "";

  for (let index = 0; index < startOffset; index += 1) {
    const emptyCell = document.createElement("span");
    emptyCell.className = "calendar-day is-empty";
    calendarGrid.append(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateValue = formatDateValue(date);
    const button = document.createElement("button");

    button.type = "button";
    button.className = "calendar-day";
    button.textContent = String(day);
    button.disabled = dateValue < minimumBookingDate;
    button.classList.toggle("is-today", dateValue === todayValue);
    button.classList.toggle("is-selected", dateValue === appointmentDateInput.value);
    button.addEventListener("click", () => {
      appointmentDateInput.value = dateValue;
      appointmentDateLabel.textContent = formatDateLabel(date);
      appointmentDateTrigger.classList.remove("is-placeholder");
      renderCalendar();
      closePickers();
    });

    calendarGrid.append(button);
  }
};

document.querySelectorAll("[data-calendar-nav]").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.calendarNav === "next" ? 1 : -1;

    calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + direction, 1);
    renderCalendar();
  });
});

appointmentDateTrigger.classList.add("is-placeholder");
appointmentTimeTrigger.classList.add("is-placeholder");
appointmentDateTrigger.addEventListener("click", () => {
  renderCalendar();
  togglePicker(getPicker(appointmentDateTrigger));
});
appointmentTimeTrigger.addEventListener("click", () => togglePicker(getPicker(appointmentTimeTrigger)));

document.addEventListener("click", (event) => {
  if (!event.target.closest(".custom-picker")) {
    closePickers();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePickers();
  }
});

renderCalendar();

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

  if (!appointmentDateInput.value || !appointmentTimeInput.value) {
    formStatus.textContent = "Выберите дату и время записи.";

    if (!appointmentDateInput.value) {
      renderCalendar();
      togglePicker(getPicker(appointmentDateTrigger));
    } else {
      togglePicker(getPicker(appointmentTimeTrigger));
    }

    return;
  }

  const formData = new FormData(bookingForm);
  const bookingRequest = Object.fromEntries(formData.entries());

  bookingRequest.appointmentDateTime = `${bookingRequest.appointmentDate}T${bookingRequest.appointmentTime}`;
  bookingRequest.source = "landing";
  bookingRequest.createdAt = new Date().toISOString();

  console.log("Booking request:", bookingRequest);

  formStatus.textContent = "Заявка собрана и выведена в console.log.";
  bookingForm.reset();
  appointmentDateLabel.textContent = "дд.мм.гггг";
  appointmentTimeLabel.textContent = "Выберите время";
  appointmentDateTrigger.classList.add("is-placeholder");
  appointmentTimeTrigger.classList.add("is-placeholder");
  timePopover.querySelectorAll(".time-option").forEach((item) => {
    item.classList.remove("is-selected");
    item.setAttribute("aria-selected", "false");
  });
  renderCalendar();
});
