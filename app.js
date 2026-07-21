/*
 * UPDATE THE INVITATION HERE
 * Leave a value empty ("") to display the elegant placeholder state.
 */
const invitationConfig = {
  partnerOne: "Ziyaad",
  partnerTwo: "Nameera",
  announcement: "With full hearts",
  dateDisplay: "Friday · 14 August 2026",
  nikahDisplay: "Nikah at Jummah Masjid · 5:00 PM",
  receptionLead: "Followed by a dinner reception at",
  receptionDetails: "Taher Bagh · Champ de Mars · 6:30 PM",
  dialogNikah: "Jummah Masjid · 5:00 PM",
  dialogReception: "Taher Bagh · Champ de Mars · 6:30 PM",
  venueName: "Taher Bagh, Champ de Mars",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Taher+Bagh+Champ+de+Mars+Mauritius",
  rsvpText: "", // Example: "Before 20 March 2027 · +230 5xxx xxxx"
  calendar: {
    start: "20260814T130000Z",
    end: "20260814T190000Z",
    location: "Jummah Masjid; Taher Bagh, Champ de Mars, Mauritius",
  },
  note: "We look forward to celebrating this joyful evening with you.",
};

const $ = (selector) => document.querySelector(selector);
const intro = $("#intro");
const invitation = $("#invitation");
const openButton = $("#openInvitation");
const replayButton = $("#replayInvitation");
const soundButton = $("#soundToggle");
const weddingAudio = $("#weiAudio");
const detailsDialog = $("#detailsDialog");
const showDetailsButton = $("#showDetails");
const closeDetailsButton = $("#closeDetails");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let isOpening = false;
let soundEnabled = true;
let timers = [];

function setText(selector, value, fallback) {
  const element = $(selector);
  if (element) element.textContent = value || fallback;
}

function applyConfiguration() {
  setText("#partnerOne", invitationConfig.partnerOne, "Ziyaad");
  setText("#partnerTwo", invitationConfig.partnerTwo, "Nameera");
  setText("#announcement", invitationConfig.announcement, "With full hearts");
  setText("#dateDisplay", invitationConfig.dateDisplay, "Date to be announced");
  setText("#nikahDisplay", invitationConfig.nikahDisplay, "Nikah details to follow");
  setText("#receptionLead", invitationConfig.receptionLead, "Followed by a dinner reception at");
  setText("#receptionDetails", invitationConfig.receptionDetails, "Venue and time to be announced");
  setText("#dialogDate", invitationConfig.dateDisplay, "To be announced");
  setText("#dialogNikah", invitationConfig.dialogNikah, "To be announced");
  setText("#dialogReception", invitationConfig.dialogReception, "To be announced");
  setText("#dialogRsvp", invitationConfig.rsvpText, "Details to follow");
  setText("#dialogNote", invitationConfig.note, "The full celebration details will be shared soon.");

  configureMapLink();
  configureCalendarLink();
}

function configureMapLink() {
  const link = $("#mapLink");
  if (invitationConfig.mapUrl) {
    link.href = invitationConfig.mapUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.classList.remove("is-disabled");
    link.removeAttribute("aria-disabled");
  } else {
    disableLink(link);
  }
}

function configureCalendarLink() {
  const link = $("#calendarLink");
  const { start, end, location } = invitationConfig.calendar;
  if (!start || !end) {
    disableLink(link);
    return;
  }

  const title = encodeURIComponent(`${invitationConfig.partnerOne} & ${invitationConfig.partnerTwo}'s Wedding`);
  const details = encodeURIComponent("Nikah at Jummah Masjid at 5:00 PM, followed by a dinner reception at Taher Bagh, Champ de Mars at 6:30 PM.");
  const calendarLocation = encodeURIComponent(location || invitationConfig.venueName);
  link.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${calendarLocation}`;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.classList.remove("is-disabled");
  link.removeAttribute("aria-disabled");
}

function disableLink(link) {
  link.removeAttribute("href");
  link.removeAttribute("target");
  link.classList.add("is-disabled");
  link.setAttribute("aria-disabled", "true");
}

function later(callback, delay) {
  const timer = window.setTimeout(callback, delay);
  timers.push(timer);
}

function clearTimers() {
  timers.forEach(window.clearTimeout);
  timers = [];
}

function syncSoundButton() {
  soundButton.setAttribute("aria-pressed", String(soundEnabled));
  soundButton.setAttribute("aria-label", soundEnabled ? "Pause music" : "Play music");
}

function startWeddingMusic() {
  weddingAudio.volume = 1;
  soundEnabled = true;
  weddingAudio.play().then(syncSoundButton).catch(() => {
    soundEnabled = false;
    syncSoundButton();
  });
}

function openInvitation() {
  if (isOpening) return;
  isOpening = true;
  clearTimers();
  startWeddingMusic();

  const fast = prefersReducedMotion.matches;
  intro.classList.add("is-opening");
  openButton.disabled = true;

  later(() => {
    invitation.classList.add("is-active");
    invitation.setAttribute("aria-hidden", "false");
    intro.classList.add("is-leaving");
  }, fast ? 0 : 1150);

  later(() => {
    invitation.classList.add("is-revealed");
  }, fast ? 20 : 1640);

  later(() => {
    isOpening = false;
    showDetailsButton.focus({ preventScroll: true });
  }, fast ? 50 : 3900);
}

function replayInvitation() {
  clearTimers();
  isOpening = false;
  if (detailsDialog.open) detailsDialog.close();

  invitation.classList.remove("is-revealed", "is-active");
  invitation.setAttribute("aria-hidden", "true");
  intro.classList.remove("is-leaving", "is-opening");
  openButton.disabled = false;
  openButton.focus({ preventScroll: true });
}

function toggleSound() {
  if (weddingAudio.paused) {
    weddingAudio.play().then(() => {
      soundEnabled = true;
      syncSoundButton();
    }).catch(() => {
      soundEnabled = false;
      syncSoundButton();
    });
    return;
  }

  weddingAudio.pause();
  soundEnabled = false;
  syncSoundButton();
}

function showDetails() {
  if (typeof detailsDialog.showModal === "function") {
    detailsDialog.showModal();
  } else {
    detailsDialog.setAttribute("open", "");
  }
}

function closeDetails() {
  if (typeof detailsDialog.close === "function") detailsDialog.close();
  else detailsDialog.removeAttribute("open");
}

openButton.addEventListener("click", openInvitation);
replayButton.addEventListener("click", replayInvitation);
soundButton.addEventListener("click", toggleSound);
showDetailsButton.addEventListener("click", showDetails);
closeDetailsButton.addEventListener("click", closeDetails);

detailsDialog.addEventListener("click", (event) => {
  const rect = detailsDialog.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (clickedBackdrop) closeDetails();
});

document.querySelectorAll(".action-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("aria-disabled") === "true") event.preventDefault();
  });
});

applyConfiguration();
syncSoundButton();
