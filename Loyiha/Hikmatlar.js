let hikmatlar = [
  {
    id: 1,
    text: "Ilm qayd qilinmasa, u yo'qoladi.",
    author: "Imom Shofiiy",
    isFavorite: false,
    category: "Ilm"
  },
  {
    id: 2,
    text: "Yaxshilikning mukofoti faqat yaxshilikdir.",
    author: "Qur'on, Ar-Rahmon surasi",
    isFavorite: true,
    category: "Yaxshilik"
  },
  {
    id: 3,
    text: "Vaqt qilichdir, agar sen uni kesmasang, u seni kesadi.",
    author: "Hikmat",
    isFavorite: false,
    category: "Vaqt"
  },
  {
    id: 4,
    text: "Sizlarning eng yaxshingiz boshqalarga foydasi tegadiganingizdir.",
    author: "Hadis",
    isFavorite: false,
    category: "Yaxshilik"
  },
  {
    id: 5,
    text: "Go'zal xulq — kishining ziynatidir.",
    author: "Hikmat",
    isFavorite: false,
    category: "Odob"
  },
  {
    id: 6,
    text: "Kim sabr qilsa, murodiga yetadi.",
    author: "Maqol",
    isFavorite: true,
    category: "Sabr"
  },
  {
    id: 7,
    text: "Dunyo bir kunlikdir, uni ibodat bilan o'tkaz.",
    author: "Hasan Basriy",
    isFavorite: false,
    category: "Ibodat"
  }
];

let time = document.getElementById('clock')
let kun = document.getElementById('date')


setInterval(() => {
    const vaqt = new Date()

    const soat = vaqt.getHours().toString().padStart(2, "0")
    const minut = vaqt.getMinutes().toString().padStart(2, "0")
    const sekund = vaqt.getSeconds().toString().padStart(2, "0")
    const date = vaqt.getDate()
    const month = vaqt.getMonth().toString().padStart(2, "0")
    const year = vaqt.getFullYear()

    time.innerText = `${soat}:${minut}:${sekund}`
    kun.innerText = `📅${date}.${month}.${year}`
}, 1000);

let favorites = hikmatlar.filter(h => h.isFavorite);


const cardsContainer = document.getElementById("cards");
const allBtn = document.getElementById("allBtn");
const favBtn = document.getElementById("favBtn"); 

function renderCards(data) {
  cardsContainer.innerHTML = "";

  if (data.length === 0) {
    cardsContainer.innerHTML = `<div class="empty">Hikmatlar yo‘q 😔</div>`;
    return;
  }

  data.forEach((quote, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="star ${quote.isFavorite ? "active" : ""}" data-index="${index}">⭐</div>
      <div class="delete" data-index="${index}">🗑</div>
      <p>${quote.text}</p>
      <div class="author">${quote.author}</div>
    `;

    cardsContainer.appendChild(card);
  });

  addEvents(data);
}

function addEvents(data) {
  document.querySelectorAll(".star").forEach(star => {
    star.addEventListener("click", () => {
      const index = star.getAttribute("data-index");
      toggleFavorite(data[index]);
    });
  });
  
  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      deleteQuote(data[index]);
    });
  });
}

function toggleFavorite(quote) {
  quote.isFavorite = !quote.isFavorite;

  favorites = hikmatlar.filter(h => h.isFavorite);

  refreshView();
}

function deleteQuote(quote) {
  hikmatlar = hikmatlar.filter(h => h !== quote);
  favorites = favorites.filter(h => h !== quote);

  refreshView();
}

function refreshView() {
  if (favBtn.classList.contains("active")) {
    renderCards(favorites);
  } else {
    renderCards(hikmatlar);
  }
}

allBtn.onclick = () => {
  allBtn.classList.add("active");
  favBtn.classList.remove("active");
  renderCards(hikmatlar);
};

favBtn.onclick = () => {
  favBtn.classList.add("active");
  allBtn.classList.remove("active");
  renderCards(favorites);
};

renderCards(hikmatlar);
