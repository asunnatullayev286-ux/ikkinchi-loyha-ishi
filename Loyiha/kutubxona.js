const kutubxonaKitoblari = [
    {
        id: 1,
        title: "Ramazon va Taqvo",
        author: "Shayx Muhammad Sodiq Muhammad Yusuf",
        pages: 160,
        image: "https://ildizkitoblari.uz/public/files/2024-03-12T02-41-41.568Z_photo_2024-03-12_07-38-07.jpg", // Rasm manzili
        category: "Ma'naviyat"
    },
    {
        id: 2,
        title: "Ihyou ulumid-din",
        author: "Imom G'azzoliy",
        pages: 85,
        image: "https://ildizkitoblari.uz/public/files/2023-12-16T05-02-37.629Z_photo_2023-12-16_10-00-13.jpg",
        category: "Fiqh"
    },
    {
        id: 3,
        title: "Hadis va Hayot",
        author: "Shayx Muhammad Sodiq Muhammad Yusuf",
        pages: 240,
        image: "https://ildizkitoblari.uz/public/files/2024-04-14T12-48-53.306Z_photo_2024-04-14_17-47-02.jpg",
        category: "Hadis"
    },
    {
        id: 4,
        title: "Ramazon sog'inchi",
        author: "Oiz al-Qarniy",
        pages: 110,
        image: "https://cdn.asaxiy.uz/asaxiy-content/product/items/mobile/40412e3eca61edad5b586163f787a1b220250215183706735051ZdV7yylwV.jpg.webp",
        category: "Ruhiyat"
    },
    {
        id: 5,
        title: "Mo'minning qalqoni",
        author: "Abu Homid G'azzoliy",
        pages: 65,
        image: "https://cdn.mutolaa.com/media/books/2025/05/Mominning_qalqoni.jpg",
        category: "Zikr"
    },
    {
        id: 6,
        title: "Saodat asri qissalari",
        author: "Lutfiy Qozonchi",
        pages: 450,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Ahmad_Lutfiy_Qozonchining_%22Saodat_asri_qissalari%22_kitobi.jpg/250px-Ahmad_Lutfiy_Qozonchining_%22Saodat_asri_qissalari%22_kitobi.jpg",
        category: "Tarix"
    },
    {
        id: 7,
        title: "Oltin silsila",
        author: "Hadis to'plami",
        pages: 320,
        image: "https://olcha.uz/image/700x700/products/2022-02-15/oltin-silsila-saikhi-muslim-1-zhuz-36890-0.jpeg",
        category: "Hadis"
    }
];
const params = new URLSearchParams(window.location.search);
console.log(params.get("type"));
console.log(params);

let rasm = document.getElementById('rasm')
let title = document.getElementById('title')
let text = document.getElementById('text')
let btn = document.getElementById('but')
let temp = document.getElementById('temp')
let asosiy = document.querySelector('.asosiy')
let button = document.getElementById('button')
let time = document.getElementById('time')
let year = document.getElementById('year')
let vaqtKurish = document.getElementById('soat')
function yaratish(malumot) {
    asosiy.innerHTML = ''
    malumot.forEach(qator => {
        let nusxa = temp.content.cloneNode(true);
        let rasm = nusxa.querySelector('.card-rasm');
        let title = nusxa.querySelector('.card-title');
        let text = nusxa.querySelector('.card-matn');
        let btn = nusxa.querySelector('.card-btn');

        rasm.src = qator.image;
        title.innerText = qator.title;
        text.innerText = qator.author;
        btn.innerText = `${qator.pages}-bet`;
        asosiy.appendChild(nusxa)
    });
}
let modalYear = document.querySelector('.modal-day')
let modalSoat = document.querySelector('.know-time')
setInterval(() => {
    const vaqt = new Date()
    const soat = vaqt.getHours().toString().padStart(2, '0')
    const minut = vaqt.getMinutes().toString().padStart(2, '0')
    const sekunt = vaqt.getSeconds().toString().padStart(2, '0')
    const kun = vaqt.getDate().toString().padStart(2, '0')
    const oy = vaqt.getMonth() + 1;
    const yil = vaqt.getFullYear()

    time.innerText = `${soat}:${minut}:${sekunt}`
    year.innerText = `${kun}.${oy.toString().padStart(2, '0')}.${yil}`

    modalSoat.innerText = `${soat}:${minut}:${sekunt}`
    modalYear.innerText = `${kun}.${oy.toString().padStart(2, '0')}.${yil}`

})

function Tartiblash(type) {
    if (type == "All") {
        yaratish(kutubxonaKitoblari)
    }
    if (type == 'usish') {
        const alifboBuyicha = kutubxonaKitoblari.sort((a, b) => {
            return a.pages - b.pages
        })
        yaratish(alifboBuyicha)
    }
    if (type == 'kamayish') {
        const alifboBuyicha = kutubxonaKitoblari.sort((a, b) => {
            return b.pages - a.pages
        })
        yaratish(alifboBuyicha)
    }
}
function alifbo(type) {
    if (type == 'az') {
        const betlar = kutubxonaKitoblari.sort((a, b) => {
            return a.title.localeCompare(b.title)
        })
        yaratish(betlar)
    }
    else if (type == 'za') {
        const betlar = kutubxonaKitoblari.sort((a, b) => {
            return b.title.localeCompare(a.title)
        })
        yaratish(betlar)
    }
}
yaratish(kutubxonaKitoblari);
let modalCon = document.querySelector('.modal-con')
vaqtKurish.addEventListener('click',()=>{
    modalCon.style.display = 'flex'
})
let exit = document.querySelector('.exit')

exit.addEventListener('click',()=>{
    modalCon.style.display = 'none'
})