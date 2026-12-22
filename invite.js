import { couple, compliments, events, stories } from "./details.js";

const find = (selector) => document.querySelector(selector);
const requested = new URLSearchParams(location.search)
  .get("event")
  ?.trim()
  .toLowerCase();
const mode = ["both", "engagement"].includes(requested)
  ? requested
  : "marriage";
const both = mode === "both";
const selected = both ? [events.engagement, events.marriage] : [events[mode]];
const first = selected[0];

function element(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function renderCouple() {
  const names = couple.map((person) => person.name).join(" & ");
  document.title = names + " · Wedding Invitation";
  find(".hero-names").textContent = find(".footer-names").textContent = names;
  find(".invite-monogram-text").textContent = couple
    .map((person) => person.name.charAt(0))
    .join("&");
  find(".footer-compliments-names").textContent = compliments;
  const cards = document.querySelectorAll(".family-card");
  couple.forEach((person, index) => {
    document.querySelectorAll(".invite-names .name")[index].textContent =
      person.name;
    const card = cards[index];
    card.querySelector(".family-name").textContent = person.fullName;
    card.querySelector(".family-parents").textContent = person.parents;
    card
      .querySelector(".family-address")
      .replaceChildren(
        person.address[0],
        document.createElement("br"),
        person.address[1],
      );
  });
}

function renderEvent(event) {
  const { label, dateLong, venueName, venueAddress } = event;
  find(".hero .btn").before(
    element("p", "serif hero-date", label + " · " + dateLong),
    element("p", "serif hero-place", venueName + ", " + venueAddress),
  );
  const card = element("article", "event-card");
  card.append(
    element("div", "event-time", event.time),
    element("h3", "", label),
    element("p", "serif event-description", event.description),
    element("p", "event-when", dateLong),
  );
  find(".event-grid").append(card);

  const block = element("div", "venue-block");
  if (both) block.append(element("h3", "venue-label", label));
  const address = element("p", "serif venue-address", venueName);
  address.append(document.createElement("br"), venueAddress);
  const map = element("div", "venue-map");
  const frame = document.createElement("iframe");
  frame.title = label + " venue map";
  frame.loading = "lazy";
  frame.src =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(event.mapEmbedQuery) +
    "&output=embed";
  map.append(frame);
  const link = element("a", "btn btn-ghost", "Open in Maps");
  link.href = event.mapUrl;
  link.target = "_blank";
  link.rel = "noopener";
  block.append(address, map, link);
  find(".venue-list").append(block);
}

function renderInvitation() {
  renderCouple();
  const dates = selected.map((event) => event.dateShort).join(" · ");
  find(".invite-subtitle").textContent =
    "Tap to open your invitation to our " +
    (both ? "Engagement & Wedding" : first.label);
  find(".invite-date-badge").textContent = both ? dates : first.dateLong;
  find(".footer-date").textContent = dates;
  find(".story h2").textContent = stories[mode].title;
  find(".story-text").textContent = stories[mode].text;
  find(".details h2").textContent = both ? "Wedding Events" : first.label;
  find(".venue .eyebrow").textContent = both ? "The Venues" : "The Venue";
  find(".venue h2").textContent = both ? "Where To Find Us" : first.venueName;
  selected.forEach(renderEvent);
}

function decorate() {
  const heart = find(".hero .heart-icon").cloneNode(true);
  heart.removeAttribute("class");
  heart.setAttribute("fill", "currentColor");
  const petal = heart.cloneNode(true);
  petal.firstElementChild.setAttribute(
    "d",
    "M12 2c3 4 6 6 6 10a6 6 0 1 1-12 0c0-4 3-6 6-10z",
  );
  const ring = heart.cloneNode(false);
  ring.innerHTML =
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/>';
  const shapes = [heart, petal, ring];
  const random = (max) => Math.random() * max;
  for (let i = 0; i < 22; i++) {
    const spark = element("span", "spark");
    Object.assign(spark.style, {
      left: random(100) + "%",
      top: random(100) + "%",
      animationDelay: random(5) + "s",
      animationDuration: 2.5 + random(3.5) + "s",
    });
    find(".invite-sparkle").append(spark);
    const item = element("div", "fx-item");
    Object.assign(item.style, {
      left: random(100) + "%",
      animationDelay: random(12) + "s",
      animationDuration: 9 + random(10) + "s",
    });
    item.style.setProperty("--drift", random(160) - 80 + "px");
    item.style.setProperty(
      "--spin",
      (Math.random() > 0.5 ? 1 : -1) * (180 + random(360)) + "deg",
    );
    const shape = shapes[Math.floor(random(3))].cloneNode(true);
    shape.style.width = shape.style.height = 12 + random(22) + "px";
    item.append(shape);
    find(".fx-layer").append(item);
  }
}

const music = find("audio");
const toggle = find(".music-toggle");
music.volume = 0.4;
function updateMusic() {
  const playing = !music.paused && !music.error;
  toggle.classList.toggle("playing", playing);
  toggle.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  toggle
    .querySelector("path")
    .setAttribute("d", playing ? "M7 5h2v14H7zm8 0h2v14h-2z" : "M9 5v14l11-7z");
}
async function playMusic() {
  try {
    await music.play();
  } catch (error) {
    updateMusic();
    if (error.name !== "AbortError") console.warn("Music unavailable", error);
  }
}
for (const event of ["play", "pause", "error"])
  music.addEventListener(event, updateMusic);
toggle.addEventListener("click", () =>
  music.paused ? playMusic() : music.pause(),
);

const wrapper = find(".invitation-cover-wrapper");
function openInvitation() {
  if (wrapper.classList.contains("invitation-closing")) return;
  wrapper.classList.add("invitation-closing");
  playMusic();
  setTimeout(() => {
    wrapper.remove();
    document.body.style.overflow = "";
    document
      .querySelectorAll("[inert]")
      .forEach((node) => (node.inert = false));
  }, 1250);
}
document.body.style.overflow = "hidden";
document
  .querySelectorAll("section,footer,.music-toggle")
  .forEach((node) => (node.inert = true));
wrapper.addEventListener("click", openInvitation);
wrapper.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvitation();
  }
});
find(".hero .btn").addEventListener("click", () =>
  find("#gallery").scrollIntoView({ behavior: "smooth" }),
);
renderInvitation();
decorate();
requestAnimationFrame(() => find(".hero-content").classList.add("in"));
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
  },
  { threshold: 0.15 },
);
document
  .querySelectorAll(".container.reveal")
  .forEach((node) => observer.observe(node));
