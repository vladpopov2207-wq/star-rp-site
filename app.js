// === Настройки (вставь свои ссылки) ===
const LINKS = {
  discord: "https://discord.gg/PASTE_YOUR_INVITE",
  launcherWindows: "https://example.com/STAR-RP-Launcher.exe",
  forum: "https://forum.example.com",
  mirror1: "https://example.com/mirror1",
  mirror2: "https://example.com/mirror2",
  ip: "play.star-rp.ua:7777",
};

// === Элементы ===
const yearEl = document.getElementById("year");
const onlineEl = document.getElementById("online");
const serversEl = document.getElementById("servers");

const ipEl = document.getElementById("ip");
const copyIpBtn = document.getElementById("copyIp");

const discordLink = document.getElementById("discordLink");
const openDiscord = document.getElementById("openDiscord");
const discordText = document.getElementById("discordText");

const launcherLink = document.getElementById("launcherLink");
const winDownload = document.getElementById("winDownload");
const forumLink = document.getElementById("forumLink");
const mirror1 = document.getElementById("mirror1");
const mirror2 = document.getElementById("mirror2");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const btnLogin = document.getElementById("btnLogin");
const btnRegister = document.getElementById("btnRegister");
const closeModal = document.getElementById("closeModal");

const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

// === Инициализация ===
yearEl.textContent = new Date().getFullYear();

ipEl.textContent = LINKS.ip;
discordLink.href = LINKS.discord;
openDiscord.href = LINKS.discord;
discordText.textContent = LINKS.discord.replace("https://", "");

launcherLink.href = LINKS.launcherWindows;
winDownload.href = LINKS.launcherWindows;

forumLink.href = LINKS.forum;
mirror1.href = LINKS.mirror1;
mirror2.href = LINKS.mirror2;

// Фейковый онлайн (потом заменим на реальный API)
const fakeOnline = () => {
  const base = 1200;
  const jitter = Math.floor(Math.random() * 300);
  onlineEl.textContent = String(base + jitter);
};
fakeOnline();
setInterval(fakeOnline, 5000);

// Копировать IP
copyIpBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(LINKS.ip);
    copyIpBtn.textContent = "Скопировано";
    setTimeout(() => (copyIpBtn.textContent = "Копировать"), 1200);
  } catch {
    alert("Не получилось скопировать. Скопируй вручную: " + LINKS.ip);
  }
});

// Модалка вход/рег
const openModal = (title) => {
  modalTitle.textContent = title;
  modal.classList.add("show");
};
const hideModal = () => modal.classList.remove("show");

btnLogin.addEventListener("click", () => openModal("Вход"));
btnRegister.addEventListener("click", () => openModal("Регистрация"));
closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});

// Бургер меню
burger.addEventListener("click", () => nav.classList.toggle("show"));
