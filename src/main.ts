import "./style.css";
import {
  categories,
  dentists,
  faqs,
  services,
  stories,
  timeSlots,
  type ServiceCategory,
} from "./data";

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function requireEl<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node as T;
}

/* ---------- Mobile menu ---------- */
const menuButton = requireEl<HTMLButtonElement>("menu-button");
const siteNav = requireEl<HTMLElement>("site-nav");

function setMenu(open: boolean): void {
  siteNav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});
siteNav.addEventListener("click", (event) => {
  if ((event.target as HTMLElement).closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

/* ---------- Today's hours ---------- */
const todayHours = requireEl<HTMLElement>("today-hours");
const isSunday = new Date().getDay() === 0;
todayHours.textContent = isSunday
  ? "Today (Sunday) · 10:00 AM–2:00 PM"
  : "Today · 9:30 AM–8:30 PM";

/* ---------- Services with category filter ---------- */
const filterRow = requireEl<HTMLElement>("filter-row");
const serviceList = requireEl<HTMLUListElement>("service-list");
const treatmentSelect = requireEl<HTMLSelectElement>("treatment");

let activeCategory: "All" | ServiceCategory = "All";

function renderServices(): void {
  serviceList.replaceChildren();
  const visible = services.filter(
    (service) => activeCategory === "All" || service.category === activeCategory,
  );

  if (visible.length === 0) {
    serviceList.append(el("li", "service-empty", "No treatments in this category yet — call us and ask."));
    return;
  }

  for (const service of visible) {
    const row = el("li", "service-row");

    const main = el("div", "service-main");
    const heading = el("h3");
    heading.append(document.createTextNode(service.name));
    heading.append(el("span", "service-category", service.category));
    main.append(heading, el("p", undefined, service.blurb), el("p", "service-note", service.note));

    const price = el("div", "service-price");
    price.append(el("strong", undefined, service.price), el("span", undefined, service.duration));
    const bookLink = el("a", "service-book", "Book this →");
    bookLink.href = "#book";
    bookLink.setAttribute("aria-label", `Book ${service.name}`);
    bookLink.addEventListener("click", () => {
      treatmentSelect.value = service.id;
    });
    price.append(bookLink);

    row.append(main, price);
    serviceList.append(row);
  }
}

for (const category of categories) {
  const chip = el("button", "filter-chip", category);
  chip.type = "button";
  chip.setAttribute("aria-pressed", String(category === activeCategory));
  chip.addEventListener("click", () => {
    activeCategory = category;
    for (const other of filterRow.querySelectorAll<HTMLButtonElement>(".filter-chip")) {
      other.setAttribute("aria-pressed", String(other === chip));
    }
    renderServices();
  });
  filterRow.append(chip);
}
renderServices();

/* ---------- Dentists ---------- */
const dentistList = requireEl<HTMLUListElement>("dentist-list");
for (const dentist of dentists) {
  const item = el("li", "dentist");
  const avatar = el("div", "dentist-avatar", dentist.initials);
  avatar.setAttribute("aria-hidden", "true");
  item.append(
    avatar,
    el("h3", undefined, dentist.name),
    el("p", "dentist-role", dentist.role),
    el("p", "dentist-cred", dentist.credentials),
    el("p", "dentist-detail", dentist.detail),
  );
  const meta = el("div", "dentist-meta");
  const speaks = el("span");
  speaks.append(el("strong", undefined, "Speaks: "), document.createTextNode(dentist.languages));
  const days = el("span");
  days.append(el("strong", undefined, "In clinic: "), document.createTextNode(dentist.days));
  meta.append(speaks, days);
  item.append(meta);
  dentistList.append(item);
}

/* ---------- Patient stories ---------- */
const storyGrid = requireEl<HTMLElement>("story-grid");
for (const story of stories) {
  const figure = el("figure", "story");
  figure.append(el("blockquote", undefined, story.quote));
  const caption = el("figcaption");
  caption.append(
    el("strong", undefined, story.name),
    document.createTextNode(` — ${story.treatment}`),
  );
  figure.append(caption);
  storyGrid.append(figure);
}

/* ---------- FAQ accordion ---------- */
const faqList = requireEl<HTMLElement>("faq-list");
faqs.forEach((faq, index) => {
  const item = el("div", "faq-item");
  const button = el("button", "faq-button");
  button.type = "button";
  button.id = `faq-button-${index}`;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `faq-panel-${index}`);
  const icon = el("span", "faq-icon", "+");
  icon.setAttribute("aria-hidden", "true");
  button.append(el("span", undefined, faq.question), icon);

  const panel = el("div", "faq-panel", faq.answer);
  panel.id = `faq-panel-${index}`;
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-labelledby", button.id);
  panel.hidden = true;

  button.addEventListener("click", () => {
    const willOpen = button.getAttribute("aria-expanded") !== "true";
    // One open at a time keeps the column calm.
    for (const other of faqList.querySelectorAll<HTMLButtonElement>(".faq-button")) {
      other.setAttribute("aria-expanded", "false");
      const otherPanel = document.getElementById(other.getAttribute("aria-controls") ?? "");
      if (otherPanel) otherPanel.hidden = true;
    }
    button.setAttribute("aria-expanded", String(willOpen));
    panel.hidden = !willOpen;
  });

  item.append(button, panel);
  faqList.append(item);
});

/* ---------- Booking form ---------- */
const form = requireEl<HTMLFormElement>("booking-form");
const nameInput = requireEl<HTMLInputElement>("patient-name");
const phoneInput = requireEl<HTMLInputElement>("patient-phone");
const dateInput = requireEl<HTMLInputElement>("visit-date");
const notesInput = requireEl<HTMLTextAreaElement>("notes");
const slotGrid = requireEl<HTMLElement>("slot-grid");
const confirmation = requireEl<HTMLElement>("confirmation");
const confirmationSummary = requireEl<HTMLElement>("confirmation-summary");
const bookAnother = requireEl<HTMLButtonElement>("book-another");

// Treatment options come from the same data as the price list.
for (const service of services) {
  const option = el("option", undefined, `${service.name} (${service.price})`);
  option.value = service.id;
  treatmentSelect.append(option);
}
const notSure = el("option", undefined, "Not sure — something hurts / general check-up");
notSure.value = "not-sure";
treatmentSelect.prepend(notSure);
treatmentSelect.value = "not-sure";

// Date picker: today onwards, defaulting to tomorrow.
function toISODate(date: Date): string {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}
const today = new Date();
dateInput.min = toISODate(today);
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
dateInput.value = toISODate(tomorrow);

// Time slots as toggle buttons.
let selectedSlot = "";
for (const slot of timeSlots) {
  const button = el("button", "slot-button", slot);
  button.type = "button";
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    selectedSlot = slot;
    for (const other of slotGrid.querySelectorAll<HTMLButtonElement>(".slot-button")) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    toggleError("slot-error", false);
  });
  slotGrid.append(button);
}

function toggleError(id: string, show: boolean): void {
  requireEl<HTMLElement>(id).hidden = !show;
}

function setInvalid(input: HTMLInputElement, invalid: boolean): void {
  if (invalid) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

/** Accepts 9847012345, 98470 12345, +91 98470 12345, 09847012345. */
function normaliseIndianMobile(raw: string): string | null {
  let digits = raw.replace(/[^\d]/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

for (const [input, errorId] of [
  [nameInput, "name-error"],
  [phoneInput, "phone-error"],
  [dateInput, "date-error"],
] as const) {
  input.addEventListener("input", () => {
    toggleError(errorId, false);
    setInvalid(input, false);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const phone = normaliseIndianMobile(phoneInput.value);
  const dateValue = dateInput.value;
  const dateIsValid = dateValue !== "" && dateValue >= toISODate(new Date());

  const nameOk = name.length >= 2;
  const phoneOk = phone !== null;
  const slotOk = selectedSlot !== "";

  toggleError("name-error", !nameOk);
  setInvalid(nameInput, !nameOk);
  toggleError("phone-error", !phoneOk);
  setInvalid(phoneInput, !phoneOk);
  toggleError("date-error", !dateIsValid);
  setInvalid(dateInput, !dateIsValid);
  toggleError("slot-error", !slotOk);

  if (!nameOk || !phoneOk || !dateIsValid || !slotOk) {
    const firstBad = !nameOk
      ? nameInput
      : !phoneOk
        ? phoneInput
        : !dateIsValid
          ? dateInput
          : slotGrid.querySelector<HTMLButtonElement>(".slot-button");
    firstBad?.focus();
    return;
  }

  const treatmentLabel =
    treatmentSelect.selectedOptions[0]?.textContent?.replace(/\s*\(₹[^)]*\)$/, "") ??
    "a dental visit";
  const prettyDate = new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const firstName = name.split(/\s+/)[0] ?? name;

  confirmationSummary.textContent =
    `Thank you, ${firstName}. We've noted ${treatmentLabel.toLowerCase()} on ` +
    `${prettyDate} at ${selectedSlot}. We'll call +91 ${phone} to confirm.` +
    (notesInput.value.trim() ? " Your note has been passed to the dentist." : "");

  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

bookAnother.addEventListener("click", () => {
  form.reset();
  treatmentSelect.value = "not-sure";
  dateInput.value = toISODate(tomorrow);
  selectedSlot = "";
  for (const button of slotGrid.querySelectorAll<HTMLButtonElement>(".slot-button")) {
    button.setAttribute("aria-pressed", "false");
  }
  confirmation.hidden = true;
  form.hidden = false;
  nameInput.focus();
});

/* ---------- Footer year ---------- */
requireEl<HTMLElement>("year").textContent = String(new Date().getFullYear());
