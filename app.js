const categories = ["ทั้งหมด", "แอ็กชัน", "ผจญภัย", "ปริศนา", "แข่งรถ", "กีฬา"];
const byId = (id) => document.getElementById(id);
const search = byId("search");
const categoryNav = byId("categories");
const results = byId("results");
const player = byId("player");
const frame = byId("frame");
let selected = categories[0];

for (const category of categories) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = category;
  button.addEventListener("click", () => {
    selected = category;
    render();
  });
  categoryNav.append(button);
}

function createCard(game) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  const cover = document.createElement(game.cover ? "img" : "span");
  if (game.cover) {
    cover.src = game.cover;
    cover.alt = "";
    cover.loading = "lazy";
  } else {
    cover.className = "cover";
    cover.textContent = "✦";
    cover.setAttribute("aria-hidden", "true");
  }
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = game.title;
  card.append(cover, name);
  card.addEventListener("click", () => {
    byId("game-title").textContent = game.title;
    frame.src = game.url;
    player.showModal();
  });
  return card;
}

function render() {
  for (const button of categoryNav.children) {
    button.setAttribute("aria-pressed", String(button.textContent === selected));
  }
  const query = search.value.trim().toLocaleLowerCase("th");
  const filtered = games.filter((game) =>
    (selected === categories[0] || game.category === selected) &&
    game.title.toLocaleLowerCase("th").includes(query)
  );
  results.replaceChildren(...filtered.map(createCard));
  byId("count").textContent = filtered.length + " เกม";
  byId("empty").hidden = filtered.length > 0;
  const browsingAll = !query && selected === categories[0];
  byId("empty-title").textContent = browsingAll ? "ยังไม่มีเกมในคลัง" : "ไม่พบเกม";
  byId("empty-detail").textContent = browsingAll
    ? "เกมที่เพิ่มเข้ามาจะแสดงที่นี่"
    : "ลองเปลี่ยนคำค้นหาหรือเลือกหมวดทั้งหมด";
}
search.addEventListener("input", render);
byId("close").addEventListener("click", () => player.close());
player.addEventListener("close", () => frame.removeAttribute("src"));
render();

byId("fullscreen").addEventListener("click", async () => {
  try {
    await frame.requestFullscreen();
  } catch {
    window.open(frame.src, "_blank", "noopener");
  }
});
