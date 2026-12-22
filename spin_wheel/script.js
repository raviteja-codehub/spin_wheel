// Keep event details and editable content here so the page can be updated in one place.
const CONFIG = {
  fest: {
    name: "INVENTUM 2K27",
    college: "Anil Neerukonda Institute of Technology & Sciences (ANITS)",
    department: "Department of CSE (AI&ML)",
    location: "Visakhapatnam",
  },
  event: {
    name: "Spin the Wheel",
    tagline: "Spin Your Way to Victory.",
    date: "7 January 2027",
    time: "9:30 AM onwards",
    countdownAt: "2027-01-07T09:30:00+05:30",
    venue: "I Block, ANITS",
    formUrl: "https://forms.gle/U6fu6K8tKbs3SAbo7",
    siteUrl: "",
    whatsAppShareText: "Join Spin the Wheel at INVENTUM 2K27, ANITS! 7 January 2027, I Block. Register here: ",
    // TODO: Confirm fee. Proposal says ₹50/person; poster says ₹30 single / ₹60 group.
    fee: "₹50 per person (provisional)",
    prizes: {
      winner: "₹1,200",
      runnerUp: "₹800",
    },
    // Optional published Google Sheet CSV URL. Leave empty to hide the counter.
    registrationCounterCsvUrl: "",
  },
  eligibility: "Open to students of all departments and years. Participate solo or in a team of up to 2; mixed-department teams are welcome.",
  levels: [
    { name: "The Opening Spin", level: "Level 1", spins: 3, difficulty: "Easy" },
    { name: "The Challenge Spin", level: "Level 2", spins: 2, difficulty: "Moderate" },
    { name: "The Ultimate Spin", level: "Level 3", spins: 1, difficulty: "Hardest" },
  ],
  howItWorksSummary: "Complete one task per spin. Your scores add up across all spins.",
  rules: [
    "Teams advance to the next level based on their score.",
    "Ties are settled with an extra challenge.",
    "Cheating or unfair play means disqualification.",
  ],
  certificates: {
    winner: "Cash prize + winner certificate",
    runnerUp: "Cash prize + winner certificate",
    participants: "Participation certificate for every participant",
  },
  coordinators: {
    faculty: ["Mrs. G. Suryakala Eswari", "Mrs. K. Monisushma Deep"],
    students: [
      { name: "K. Shanmukha Priya", phone: "8074092004" },
      { name: "P. Raviteja", phone: "8886898943" },
      { name: "V. Mokshmika", phone: "8919284645" },
      { name: "R. Sandeep", phone: "8125135743" },
    ],
  },
  images: {
    collegeLogo: "", // TODO: set images/college-logo.png after adding the asset.
    departmentLogo: "", // TODO: set images/department-logo.png after adding the asset.
    eventPoster: "", // TODO: set images/event-poster.png after adding the asset.
    heroBackground: "", // TODO: set images/hero-background.jpg after adding the asset.
  },
  qr: {
    size: 320,
    fileName: "inventum-2k27-registration-qr.png",
    label: "Scan to register",
    downloadLabel: "Download QR",
    downloadedMessage: "QR code downloaded.",
    errorMessage: "QR code could not be created. Please try again later.",
  },
  sound: {
    tickFrequency: 760,
    tickDuration: 0.035,
    tickVolume: 0.025,
    tickIntervalMs: 145,
    landingFrequency: 880,
    landingDuration: 0.18,
    landingVolume: 0.07,
    muteLabel: "Mute",
    unmuteLabel: "Unmute",
    unavailableMessage: "Sound is unavailable in this browser.",
    errorMessage: "Sound could not be played in this browser.",
  },
  ui: {
    countdownLabels: ["Days", "Hours", "Minutes", "Seconds"],
    eventLiveMessage: "The event is live",
    whatsappLabel: "Share on WhatsApp",
    copyLinkLabel: "Copy link",
    linkCopiedMessage: "Link copied!",
    linkCopyErrorMessage: "Could not copy the link. Copy it from the address bar instead.",
    countdownErrorMessage: "Countdown unavailable. Check the event date in the config.",
    qrLibraryErrorMessage: "QR code library is unavailable. Check your internet connection and reload.",
    soundMutedMessage: "Wheel sound muted.",
    soundEnabledMessage: "Wheel sound enabled. It plays only while spinning.",
  },
  wheelCategories: [
    { name: "Movies", tasks: ["Name three films directed by S. S. Rajamouli.", "Guess the movie from its iconic dialogue."] },
    { name: "Puzzles", tasks: ["What has keys but cannot open locks? A piano.", "Solve a quick number pattern."] },
    { name: "Riddles", tasks: ["What gets wetter as it dries? A towel.", "What has a face and two hands but no arms or legs? A clock."] },
    { name: "Tech", tasks: ["Name one real-world use of machine learning.", "Explain what a QR code does in one sentence."] },
    { name: "Fun Activity", tasks: ["Do your best robot dance for five seconds.", "Act out an everyday activity without speaking."] },
    { name: "Rapid Fire", tasks: ["Name five programming languages in ten seconds.", "Name three AI applications you use every day."] },
  ],
};

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function getSiteUrl() {
  const url = new URL(CONFIG.event.siteUrl || window.location.href, window.location.href);
  url.hash = "";
  return url.href;
}

function renderConfiguredContent() {
  document.title = CONFIG.fest.name;
  const heroTitle = document.querySelector("#hero-title");
  if (heroTitle) {
    const nameParts = CONFIG.fest.name.split(" ");
    const accent = document.createElement("span");
    accent.textContent = nameParts.pop();
    heroTitle.replaceChildren(document.createTextNode(`${nameParts.join(" ")} `), accent);
  }
  setText("#hero-department", `${CONFIG.fest.department} presents`);
  setText("#hero-college", CONFIG.fest.college);
  setText("#hero-location", CONFIG.fest.location);
  setText("#hero-date", CONFIG.event.date);
  setText("#hero-time", CONFIG.event.time);
  setText("#about-fest-name", CONFIG.fest.name);
  setText("#about-department", CONFIG.fest.department);
  setText("#about-college", CONFIG.fest.college);
  setText("#about-location", CONFIG.fest.location);
  setText("#event-card-title", CONFIG.event.name);
  setText("#spin-title-name", CONFIG.event.name.replace(/^Spin the\s+/i, ""));
  setText("#spin-tagline", `“${CONFIG.event.tagline}”`);
  setText("#event-date", CONFIG.event.date);
  setText("#event-time", CONFIG.event.time);
  setText("#event-venue", CONFIG.event.venue);
  setText("#event-location", CONFIG.fest.location);
  setText("#register-venue", CONFIG.event.venue);
  setText("#footer-department", CONFIG.fest.department);
  setText("#footer-location", CONFIG.fest.location);
  setText("#eligibilityText", CONFIG.eligibility);
  setText("#winnerPrize", CONFIG.event.prizes.winner);
  setText("#runnerUpPrize", CONFIG.event.prizes.runnerUp);
  setText("#winnerCertificate", CONFIG.certificates.winner);
  setText("#runnerUpCertificate", CONFIG.certificates.runnerUp);
  setText("#participantCertificate", CONFIG.certificates.participants);
  setText("#registrationFee", CONFIG.event.fee);
  setText("#qrLabel", CONFIG.qr.label);
  setText("#downloadQrButton", CONFIG.qr.downloadLabel);
  setText("#soundToggle", CONFIG.sound.muteLabel);
  setText("#copyLinkButton", CONFIG.ui.copyLinkLabel);
  setText("#countdownDaysLabel", CONFIG.ui.countdownLabels[0]);
  setText("#countdownHoursLabel", CONFIG.ui.countdownLabels[1]);
  setText("#countdownMinutesLabel", CONFIG.ui.countdownLabels[2]);
  setText("#countdownSecondsLabel", CONFIG.ui.countdownLabels[3]);
  setText("#countdownLive", CONFIG.ui.eventLiveMessage);
  setText("#whatsappShare", CONFIG.ui.whatsappLabel);

  const registerLink = document.querySelector("#registerLink");
  if (registerLink) registerLink.href = CONFIG.event.formUrl;
  const shareUrl = new URL("https://wa.me/");
  shareUrl.searchParams.set("text", `${CONFIG.event.whatsAppShareText}${getSiteUrl()}`);
  const whatsappShare = document.querySelector("#whatsappShare");
  if (whatsappShare) whatsappShare.href = shareUrl.href;

  const rulesList = document.querySelector("#rulesList");
  rulesList?.replaceChildren(...CONFIG.rules.map((rule) => {
    const item = document.createElement("li");
    item.textContent = rule;
    return item;
  }));

  const levelGrid = document.querySelector("#levelGrid");
  setText("#levelsSummary", CONFIG.howItWorksSummary);
  levelGrid?.replaceChildren(...CONFIG.levels.map((level, index) => {
    const card = document.createElement("article");
    card.className = `level-card${index === 1 ? " level-card-featured" : ""}`;
    const number = document.createElement("span");
    number.className = "level-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const label = document.createElement("p");
    label.className = "level-label";
    label.textContent = `${level.level} · ${level.difficulty}`;
    const title = document.createElement("h3");
    title.textContent = level.name;
    const spinCount = document.createElement("strong");
    spinCount.append(String(level.spins), " ");
    const spinLabel = document.createElement("small");
    spinLabel.textContent = level.spins === 1 ? "spin" : "spins";
    spinCount.append(spinLabel);
    card.append(number, label, title, spinCount);
    return card;
  }));

  const facultyContacts = document.querySelector("#facultyContacts");
  facultyContacts?.replaceChildren(...CONFIG.coordinators.faculty.map((name) => {
    const person = document.createElement("p");
    person.textContent = name;
    return person;
  }));

  const studentContacts = document.querySelector("#studentContacts");
  studentContacts?.replaceChildren(...CONFIG.coordinators.students.map((coordinator) => {
    const link = document.createElement("a");
    link.href = `tel:+91${coordinator.phone}`;
    link.append(coordinator.name);
    const number = document.createElement("span");
    number.textContent = `+91 ${coordinator.phone.slice(0, 5)} ${coordinator.phone.slice(5)}`;
    link.append(number);
    return link;
  }));

  const optionalImage = (imageId, source, containerSelector) => {
    const image = document.querySelector(`#${imageId}`);
    if (!image || !source) return;
    image.addEventListener("load", () => {
      image.hidden = false;
      const container = containerSelector ? document.querySelector(containerSelector) : null;
      if (container) container.hidden = false;
    }, { once: true });
    image.addEventListener("error", () => { image.hidden = true; }, { once: true });
    image.src = source;
  };
  optionalImage("collegeLogo", CONFIG.images.collegeLogo, "#identityImageSlots");
  optionalImage("departmentLogo", CONFIG.images.departmentLogo, "#identityImageSlots");
  optionalImage("eventPoster", CONFIG.images.eventPoster, "#eventPosterSlot");

  if (CONFIG.images.heroBackground) {
    const heroBackground = new Image();
    heroBackground.addEventListener("load", () => {
      document.querySelector(".hero")?.style.setProperty("--hero-background", `url("${CONFIG.images.heroBackground}")`);
    }, { once: true });
    heroBackground.src = CONFIG.images.heroBackground;
  }
}

renderConfiguredContent();

function initializeCountdown() {
  const values = document.querySelector("#countdownValues");
  const liveMessage = document.querySelector("#countdownLive");
  const errorMessage = document.querySelector("#countdownError");
  const targetTime = new Date(CONFIG.event.countdownAt).getTime();
  let countdownTimer;

  if (!Number.isFinite(targetTime)) {
    values.hidden = true;
    errorMessage.hidden = false;
    errorMessage.textContent = CONFIG.ui.countdownErrorMessage;
    return;
  }

  const updateCountdown = () => {
    const remaining = targetTime - Date.now();
    if (remaining <= 0) {
      values.hidden = true;
      liveMessage.hidden = false;
      window.clearInterval(countdownTimer);
      return;
    }

    const seconds = Math.floor(remaining / 1000);
    document.querySelector("#countdownDays").textContent = String(Math.floor(seconds / 86400));
    document.querySelector("#countdownHours").textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
    document.querySelector("#countdownMinutes").textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    document.querySelector("#countdownSeconds").textContent = String(seconds % 60).padStart(2, "0");
  };

  updateCountdown();
  if (!values.hidden) countdownTimer = window.setInterval(updateCountdown, 1000);
}

function initializeRegistrationQr() {
  const qrContainer = document.querySelector("#registrationQr");
  const status = document.querySelector("#qrStatus");
  const downloadButton = document.querySelector("#downloadQrButton");
  if (!qrContainer || !status || !downloadButton) return;

  if (!window.QRCode) {
    status.textContent = CONFIG.ui.qrLibraryErrorMessage;
    console.error(CONFIG.qr.errorMessage);
    return;
  }

  try {
    new window.QRCode(qrContainer, {
      text: CONFIG.event.formUrl,
      width: CONFIG.qr.size,
      height: CONFIG.qr.size,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.H,
    });
    const qrCanvas = qrContainer.querySelector("canvas");
    if (!qrCanvas) throw new Error("QR canvas was not created.");
    downloadButton.disabled = false;
    downloadButton.addEventListener("click", () => {
      try {
        const link = document.createElement("a");
        link.href = qrCanvas.toDataURL("image/png");
        link.download = CONFIG.qr.fileName;
        link.click();
        status.textContent = CONFIG.qr.downloadedMessage;
      } catch (error) {
        console.error(CONFIG.qr.errorMessage, error);
        status.textContent = CONFIG.qr.errorMessage;
      }
    });
  } catch (error) {
    console.error(CONFIG.qr.errorMessage, error);
    status.textContent = CONFIG.qr.errorMessage;
  }
}

async function copySiteLink() {
  const status = document.querySelector("#shareStatus");
  const siteUrl = getSiteUrl();
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(siteUrl);
    } else {
      const temporaryField = document.createElement("textarea");
      temporaryField.value = siteUrl;
      temporaryField.setAttribute("readonly", "");
      temporaryField.style.position = "fixed";
      temporaryField.style.opacity = "0";
      document.body.append(temporaryField);
      temporaryField.select();
      const copied = document.execCommand("copy");
      temporaryField.remove();
      if (!copied) throw new Error("Clipboard copy was rejected.");
    }
    status.textContent = CONFIG.ui.linkCopiedMessage;
  } catch (error) {
    console.error("Unable to copy the website link.", error);
    status.textContent = CONFIG.ui.linkCopyErrorMessage;
  }
}

document.querySelector("#copyLinkButton")?.addEventListener("click", copySiteLink);
initializeCountdown();
initializeRegistrationQr();

const wheelCanvas = document.querySelector("#wheelCanvas");
const wheelContext = wheelCanvas?.getContext("2d");
const spinButton = document.querySelector("#spinButton");
const wheelHint = document.querySelector("#wheelHint");
const resultDialog = document.querySelector("#resultDialog");
const soundToggle = document.querySelector("#soundToggle");
const soundStatus = document.querySelector("#soundStatus");

function drawWheel() {
  if (!wheelContext || !wheelCanvas) return;
  const { width, height } = wheelCanvas;
  const center = width / 2;
  const radius = center - 8;
  const slice = (Math.PI * 2) / CONFIG.wheelCategories.length;
  const colors = ["#762536", "#9d2937", "#511927", "#a53a38", "#6a1e2d", "#8d2534"];

  wheelContext.clearRect(0, 0, width, height);
  CONFIG.wheelCategories.forEach((category, index) => {
    const start = -Math.PI / 2 - slice / 2 + index * slice;
    const middle = start + slice / 2;
    wheelContext.beginPath();
    wheelContext.moveTo(center, center);
    wheelContext.arc(center, center, radius, start, start + slice);
    wheelContext.closePath();
    wheelContext.fillStyle = colors[index % colors.length];
    wheelContext.fill();
    wheelContext.strokeStyle = "#f3c66b";
    wheelContext.lineWidth = 3;
    wheelContext.stroke();

    const labelRadius = radius * 0.66;
    const x = center + Math.cos(middle) * labelRadius;
    const y = center + Math.sin(middle) * labelRadius;
    wheelContext.textAlign = "center";
    wheelContext.textBaseline = "middle";
    wheelContext.fillStyle = "#fff8f1";
    wheelContext.font = "700 30px Arial";
    wheelContext.fillText(String(index + 1), x, y - 15);
    wheelContext.font = "600 17px Arial";
    wheelContext.fillText(category.name, x, y + 15, 140);
  });

  wheelContext.beginPath();
  wheelContext.arc(center, center, 48, 0, Math.PI * 2);
  wheelContext.fillStyle = "#f3c66b";
  wheelContext.fill();
  wheelContext.fillStyle = "#24120d";
  wheelContext.font = "700 20px Arial";
  wheelContext.textAlign = "center";
  wheelContext.textBaseline = "middle";
  wheelContext.fillText("SPIN", center, center);
}

drawWheel();

let wheelRotation = 0;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let audioContext;
let spinTickTimer;
let wheelIsSpinning = false;
let soundMuted = false;

function getAudioContext() {
  if (!window.AudioContext) {
    soundStatus.textContent = CONFIG.sound.unavailableMessage;
    return null;
  }
  if (!audioContext) audioContext = new window.AudioContext();
  if (audioContext.state === "suspended") {
    audioContext.resume().catch((error) => {
      console.error(CONFIG.sound.errorMessage, error);
      soundStatus.textContent = CONFIG.sound.errorMessage;
    });
  }
  return audioContext;
}

function playTone(frequency, duration, volume) {
  if (soundMuted) return;
  const context = getAudioContext();
  if (!context || context.state !== "running") return;

  const startTime = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.01);
}

function playWheelTick() {
  playTone(CONFIG.sound.tickFrequency, CONFIG.sound.tickDuration, CONFIG.sound.tickVolume);
}

function startWheelTicks() {
  if (soundMuted || spinTickTimer) return;
  playWheelTick();
  spinTickTimer = window.setInterval(playWheelTick, CONFIG.sound.tickIntervalMs);
}

function stopWheelTicks() {
  window.clearInterval(spinTickTimer);
  spinTickTimer = undefined;
}

function startSpinSound() {
  wheelIsSpinning = true;
  if (!soundMuted && getAudioContext()) startWheelTicks();
}

function finishSpinSound() {
  wheelIsSpinning = false;
  stopWheelTicks();
  if (!soundMuted) playTone(CONFIG.sound.landingFrequency, CONFIG.sound.landingDuration, CONFIG.sound.landingVolume);
}

function updateSoundToggle() {
  soundToggle.textContent = soundMuted ? CONFIG.sound.unmuteLabel : CONFIG.sound.muteLabel;
  soundToggle.setAttribute("aria-label", soundMuted ? CONFIG.sound.unmuteLabel : CONFIG.sound.muteLabel);
  soundToggle.setAttribute("aria-pressed", String(soundMuted));
}

soundToggle?.addEventListener("click", () => {
  soundMuted = !soundMuted;
  updateSoundToggle();
  soundStatus.textContent = soundMuted ? CONFIG.ui.soundMutedMessage : CONFIG.ui.soundEnabledMessage;
  if (soundMuted) stopWheelTicks();
  else if (wheelIsSpinning && getAudioContext()) startWheelTicks();
});
updateSoundToggle();

function spinWheel() {
  if (!wheelCanvas || !spinButton || !resultDialog || spinButton.disabled) return;
  const selectedIndex = Math.floor(Math.random() * CONFIG.wheelCategories.length);
  const category = CONFIG.wheelCategories[selectedIndex];
  const sampleTask = category.tasks[Math.floor(Math.random() * category.tasks.length)];
  const fullTurns = reduceMotion.matches ? 0 : 6;
  const sliceDegrees = 360 / CONFIG.wheelCategories.length;
  const currentAngle = ((wheelRotation % 360) + 360) % 360;
  const desiredAngle = (360 - selectedIndex * sliceDegrees) % 360;
  const alignmentTurn = (desiredAngle - currentAngle + 360) % 360;
  const targetRotation = wheelRotation + fullTurns * 360 + alignmentTurn;

  spinButton.disabled = true;
  startSpinSound();
  wheelHint.textContent = "The wheel is spinning…";
  wheelCanvas.classList.add("is-spinning");
  wheelCanvas.style.transform = `rotate(${targetRotation}deg)`;
  wheelRotation = targetRotation;

  const finishSpin = () => {
    wheelCanvas.removeEventListener("transitionend", finishSpin);
    wheelCanvas.classList.remove("is-spinning");
    finishSpinSound();
    spinButton.disabled = false;
    wheelHint.textContent = `The wheel landed on ${category.name}.`;
    resultDialog.querySelector("#resultTitle").textContent = category.name;
    resultDialog.querySelector("#resultTask").textContent = sampleTask;
    if (!resultDialog.open) resultDialog.showModal();
  };

  if (reduceMotion.matches) {
    window.setTimeout(finishSpin, 20);
  } else {
    wheelCanvas.addEventListener("transitionend", finishSpin, { once: true });
  }
}

spinButton?.addEventListener("click", spinWheel);

function countCsvRows(csv) {
  let records = 0;
  let inQuotes = false;
  let hasContent = false;
  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];
    if (character === '"') {
      if (inQuotes && csv[index + 1] === '"') {
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((character === "\n" || character === "\r") && !inQuotes) {
      if (hasContent) records += 1;
      hasContent = false;
      if (character === "\r" && csv[index + 1] === "\n") index += 1;
    } else if (!/\s/.test(character)) {
      hasContent = true;
    }
  }
  if (hasContent) records += 1;
  return Math.max(0, records - 1);
}

async function loadRegistrationCount() {
  const counter = document.querySelector("#registrationCounter");
  if (!counter || !CONFIG.event.registrationCounterCsvUrl) return;

  counter.hidden = false;
  counter.textContent = "Loading registration count…";
  try {
    const response = await fetch(CONFIG.event.registrationCounterCsvUrl);
    if (!response.ok) throw new Error(`Counter request failed with status ${response.status}`);
    const count = countCsvRows(await response.text());
    counter.replaceChildren();
    counter.append("Registrations so far: ");
    const countElement = document.createElement("strong");
    countElement.textContent = String(count);
    counter.append(countElement);
  } catch (error) {
    console.error("Unable to load the registration counter.", error);
    counter.textContent = "Registration count is temporarily unavailable.";
  }
}

loadRegistrationCount();

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function closeMobileMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  primaryNav?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav?.classList.toggle("is-open", isOpen);
});

primaryNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));

const revealElements = document.querySelectorAll(".section-inner, .level-card, .prize-card, .info-panel, .contact-group");
if (reduceMotion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}
