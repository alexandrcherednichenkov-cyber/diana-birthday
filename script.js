const PHONE = "+79514870465";
const INVITE_PASSWORD = "DIANA3";
const ACCESS_STORAGE_KEY = "diana-birthday-invite-access";

Object.defineProperty(window, "PHONE", {
  value: PHONE,
  writable: false,
  configurable: false,
});

Object.defineProperty(window, "INVITE_PASSWORD", {
  value: INVITE_PASSWORD,
  writable: false,
  configurable: false,
});

const invitation = {
  childName: "Дианы",
  eventTitleLines: ["Диане", "3 года!"],
  kicker: "Семейный праздник",
  date: "20.06.2026",
  time: "15:30-18:30",
  place: "Праздничная площадка",
  introTitle: "Нежный день для маленькой именинницы",
  introCopy:
    "Будет уютная встреча для семьи и близких друзей: игры, торт, фотографии, спокойные паузы и время, чтобы дети могли просто быть детьми.",
  reason: "Третий день рождения Дианы.",
  start:
    "Собираемся без спешки, чтобы детям было комфортно познакомиться с пространством.",
  note: "Сообщите заранее про аллергию, сон или любые особенности ребенка.",
  scheduleNote:
    "Тайминг мягкий: если дети захотят задержаться на игре или отдыхе, праздник подстроится.",
  schedule: [
    {
      time: "15:30",
      title: "Встречаемся",
      text: "Обнимаемся, знакомим детей с площадкой, оставляем верхнюю одежду и подарки.",
    },
    {
      time: "16:00",
      title: "Игры и фотографии",
      text: "Небольшие активности без перегруза: шарики, музыка, мягкие игры и фото.",
    },
    {
      time: "16:30",
      title: "Анимированное представление",
      text: "Яркое представление Карамельки и единорога.",
    },
    {
      time: "17:00",
      title: "Спокойная пауза",
      text: "Можно отдохнуть, перекусить, поиграть рядом с родителями",
    },
    {
      time: "17:30",
      title: "Торт",
      text: "Главный момент дня: поздравления, торт с цифрой 3 и семейные фотографии.",
    },
    {
      time: "18:00",
      title: "Финальные объятия",
      text: "Прощаемся, и сохраняем прекрасное настроение.",
    },
  ],
  guests: [
    { label: "Семья", names: "Бабушки, дедушки и самые близкие родные" },
    { label: "Друзья", names: "Семьи друзей родителей" },
    { label: "Дети", names: "Маленькие гости 6 мес.-7 лет" },
    {
      label: "Особые гости",
      names: "Карамелька и Единорог",
    },
  ],
  contactsCopy:
    "Пожалуйста, подтвердите участие и количество взрослых и детей.",
  mapUrl:
    "https://2gis.ru/miass/geo/12244797142078760?m=60.075105%2C55.051199%2F16",
};

const setText = (id, text) => {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
};

const setHref = (id, href) => {
  const element = document.getElementById(id);
  if (element) element.setAttribute("href", href);
};

const setAttributes = (id, attributes) => {
  const element = document.getElementById(id);
  if (!element) return;

  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
};

const formatPhone = (phone) =>
  phone.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 $1 $2-$3-$4");

const phoneHref = `tel:${PHONE.replace(/[^\d+]/g, "")}`;

const passwordGate = document.getElementById("password-gate");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");
const heroTitle = document.getElementById("hero-title");

let copyResetTimer;

const unlockInvite = ({ moveFocus = true } = {}) => {
  document.body.classList.remove("is-locked");
  passwordGate?.setAttribute("hidden", "");
  passwordInput?.setAttribute("aria-invalid", "false");
  if (passwordError) passwordError.textContent = "";

  if (moveFocus) {
    requestAnimationFrame(() => heroTitle?.focus({ preventScroll: true }));
  }
};

if (localStorage.getItem(ACCESS_STORAGE_KEY) === "granted") {
  unlockInvite({ moveFocus: false });
} else {
  document.body.classList.add("is-locked");
  passwordGate?.removeAttribute("hidden");
  requestAnimationFrame(() => passwordInput?.focus());
}

if (passwordForm && passwordInput) {
  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (passwordInput.value.trim() === INVITE_PASSWORD) {
      localStorage.setItem(ACCESS_STORAGE_KEY, "granted");
      passwordInput.setAttribute("aria-invalid", "false");
      unlockInvite();
      return;
    }

    if (passwordError) passwordError.textContent = "Пароль не подошел";
    passwordInput.setAttribute("aria-invalid", "true");
    passwordForm.classList.remove("is-shaking");
    void passwordForm.offsetWidth;
    passwordForm.classList.add("is-shaking");
    passwordInput.select();
  });

  passwordInput.addEventListener("input", () => {
    passwordInput.setAttribute("aria-invalid", "false");
    if (passwordError) passwordError.textContent = "";
  });

  passwordForm.addEventListener("animationend", () => {
    passwordForm.classList.remove("is-shaking");
  });
}

const copyPhone = async () => {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(PHONE);
    return;
  }

  const field = document.createElement("textarea");
  field.value = PHONE;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  document.execCommand("copy");
  field.remove();
};

setText("event-kicker", invitation.kicker);
const titleElement = document.getElementById("hero-title");
if (titleElement && invitation.eventTitleLines) {
  titleElement.replaceChildren(
    ...invitation.eventTitleLines.map((line) => {
      const span = document.createElement("span");
      span.textContent = line;
      return span;
    }),
  );
}
setText(
  "hero-lead",
  `Приглашаем разделить с нами теплый день рождения нашей ${invitation.childName}.`,
);
setText("event-date", invitation.date);
setText("event-time", invitation.time);
setText("event-place", invitation.place);
setText("intro-title", invitation.introTitle);
setText("intro-copy", invitation.introCopy);
setText("reason-text", invitation.reason);
setText("start-text", invitation.start);
setText("note-text", invitation.note);
setText("schedule-note", invitation.scheduleNote);
setText("contacts-copy", invitation.contactsCopy);
setHref("rsvp-link", phoneHref);
setHref("phone-link", phoneHref);
setHref("event-place", invitation.mapUrl);
setHref("map-link", invitation.mapUrl);
setAttributes("event-place", {
  target: "_blank",
  rel: "noreferrer",
  "aria-label": `${invitation.place}. Открыть в 2ГИС`,
});
setAttributes("map-link", {
  target: "_blank",
  rel: "noreferrer",
});
setHref("phone-dialog-number", phoneHref);
setText("phone-dialog-number", formatPhone(PHONE));

const scheduleList = document.getElementById("schedule-list");
if (scheduleList) {
  invitation.schedule.forEach((item) => {
    const row = document.createElement("li");
    const time = document.createElement("time");
    const content = document.createElement("div");
    const title = document.createElement("h3");
    const text = document.createElement("p");

    time.textContent = item.time;
    title.textContent = item.title;
    text.textContent = item.text;
    content.append(title, text);
    row.append(time, content);
    scheduleList.appendChild(row);
  });
}

const guestList = document.getElementById("guest-list");
if (guestList) {
  invitation.guests.forEach((guest) => {
    const card = document.createElement("article");
    const label = document.createElement("span");
    const names = document.createElement("p");

    card.className = "guest-card";
    label.className = "guest-card__label";
    label.textContent = guest.label;
    names.textContent = guest.names;
    card.append(label, names);
    guestList.appendChild(card);
  });
}

const rsvpLink = document.getElementById("rsvp-link");
const phoneLink = document.getElementById("phone-link");
const phoneDialog = document.getElementById("phone-dialog");
const phoneDialogClose = document.getElementById("phone-dialog-close");
const phoneCopyButton = document.getElementById("phone-copy-button");
const isMobileDialer = () =>
  window.matchMedia("(max-width: 840px), (pointer: coarse)").matches;

const showPhoneDialog = (readonlyPhone = PHONE) => {
  setHref("phone-dialog-number", `tel:${readonlyPhone.replace(/[^\d+]/g, "")}`);
  setText("phone-dialog-number", formatPhone(readonlyPhone));
  if (phoneCopyButton) phoneCopyButton.textContent = "Скопировать номер";

  if (phoneDialog && typeof phoneDialog.showModal === "function") {
    phoneDialog.showModal();
    return true;
  }

  return false;
};

[rsvpLink, phoneLink].forEach((link) => {
  if (!link) return;

  link.addEventListener("click", (event) => {
    if (isMobileDialer()) return;
    if (!phoneDialog || typeof phoneDialog.showModal !== "function") return;

    event.preventDefault();
    showPhoneDialog(PHONE);
  });
});

if (phoneDialogClose && phoneDialog) {
  phoneDialogClose.addEventListener("click", () => phoneDialog.close());
}

if (phoneDialog) {
  phoneDialog.addEventListener("click", (event) => {
    if (event.target === phoneDialog) phoneDialog.close();
  });
}

if (phoneCopyButton) {
  phoneCopyButton.addEventListener("click", async () => {
    clearTimeout(copyResetTimer);

    try {
      await copyPhone();
      phoneCopyButton.textContent = "Номер скопирован";
    } catch {
      phoneCopyButton.textContent = "Не удалось скопировать";
    }

    copyResetTimer = window.setTimeout(() => {
      phoneCopyButton.textContent = "Скопировать номер";
    }, 1800);
  });
}

const revealTargets = document.querySelectorAll(
  ".intro__grid, .detail-item, .schedule__heading, .timeline li, .guest-card, .contacts__panel",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal-ready");
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => {
    element.classList.add("is-visible");
  });
}
