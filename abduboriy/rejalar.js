const plans = [
    {
        id: 1,
        title: "Saharlik qilish",
        description: "Baraka va quvvat uchun saharlikda qatnashish va niyat qilish",
        category: "Ibodat",
        isCompleted: true,
        date: "15.02.2026"
    },
    {
        id: 2,
        title: "Qur'on mutolaasi",
        description: "Bugun Baqara surasidan 10 sahifa o'qishni niyat qildim",
        category: "Ilm",
        isCompleted: false,
        date: "15.02.2026"
    },
    {
        id: 3,
        title: "Kitob o'qish",
        description: "Shayx Muhammad Sodiq Muhammad Yusufning 'Iymon' kitobidan 20 bet mutolaa",
        category: "Ilm",
        isCompleted: false,
        date: "15.02.2026"
    },
    {
        id: 4,
        title: "Yaxshilik qilish",
        description: "Bugun ko'chada kamida bitta insonga yordam berish yoki tabassum qilish",
        category: "Odob",
        isCompleted: true,
        date: "15.02.2026"
    },
    {
        id: 5,
        title: "Iftorlikka yordam",
        description: "Oilamga iftorlik dasturxonini tayyorlashda ko'maklashish",
        category: "Ehson",
        isCompleted: false,
        date: "15.02.2026"
    },
    {
        id: 6,
        title: "Zikr va duolar",
        description: "Kechki payt 'Istig'for' va 'Tasbeh'larni aytish",
        category: "Ibodat",
        isCompleted: false,
        date: "15.02.2026"
    },
    {
        id: 7,
        title: "Ehson qilish",
        description: "Ehtiyojmand oilaga yoki masjid fondiga xayriya qilish",
        category: "Ehson",
        isCompleted: false,
        date: "15.02.2026"
    }
];

let addButton = document.getElementById('addButton')
let input = document.getElementById('input')
let template = document.getElementById('template')
let closeBtn = document.getElementById('close-btn')
let openBtn = document.querySelector('.open-btn')
let modal = document.querySelector('.modal-con')
let list = document.getElementById('list')

let all = document.getElementById('all')
let finished = document.getElementById('finished')
let unfinished = document.getElementById('unfinished')

addButton.addEventListener('click', function () {
    let malumot = input.value.trim()
    if (malumot === "") {
        return
    }

    let nusxa = template.content.cloneNode(true)
    let textSpan = nusxa.querySelector('.matn')
    textSpan.innerText = malumot
    list.appendChild(nusxa)
    input.value = ''
})

input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        addButton.click()
    }
})

list.addEventListener('click', function (e) {
    if (e.target.className === 'fa-solid fa-trash') {
        e.target.parentElement.parentElement.remove()
    }
    else if (e.target.className === 'fa-solid fa-check') {
        let item = e.target.parentElement.parentElement
        item.setAttribute('data-done', 'true')
    }
})

closeBtn.addEventListener('click', function () {
    modal.style.display = 'none'
})

openBtn.addEventListener('click', function () {
    modal.style.display = 'flex'
})

all.addEventListener('click', function () {
    let items = document.getElementsByClassName('item')
    for (let i = 0; i < items.length; i++) {
        items[i].style.display = 'flex'
        let text = items[i].getElementsByClassName('matn')[0]
        text.style.textDecoration = 'none'
    }
})

finished.addEventListener('click', function () {
    let items = document.getElementsByClassName('item')
    for (let i = 0; i < items.length; i++) {
        let item = items[i]
        let text = item.getElementsByClassName('matn')[0]
        if (item.getAttribute('data-done') === 'true') {
            items[i].style.display = 'flex'
            text.style.textDecoration = 'line-through'

        } else {
            items[i].style.display = 'none'
            text.style.textDecoration = 'none'
        }
    }
})

unfinished.addEventListener('click', function () {
    let items = document.getElementsByClassName('item')
    for (let i = 0; i < items.length; i++) {
        let item = items[i]
        let text = item.getElementsByClassName('matn')[0]
        if (item.getAttribute('data-done') !== 'true') {
            items[i].style.display = 'flex'
            text.style.textDecoration = 'none'
        } else {
            items[i].style.display = 'none'
            text.style.textDecoration = 'none'
        }
    }
})

const soatCon = document.querySelector('.soat-con')
const soat = document.querySelector('.soat')

soat.addEventListener('click', () => {
    soatCon.style.display = 'flex'
})

setInterval(() => {
    const vaqt = new Date()
    let time = document.querySelector('.know-time')

    const soat = vaqt.getHours().toString().padStart(2, "0")
    const minut = vaqt.getMinutes().toString().padStart(2, "0")
    const sekund = vaqt.getSeconds().toString().padStart(2, "0")

    time.innerText = `${soat}:${minut}:${sekund}`
}, 1000);

const exitBtn = document.querySelector('.exit')

exitBtn.addEventListener('click', () => {
    soatCon.style.display = 'none'
})

let temp = document.getElementById('template')
let renderList = document.getElementById('list')
function Yaratish(malumot) {
    malumot.forEach(qator => {
        const nusxa = temp.content.cloneNode(true)
        let titleText = nusxa.querySelector('.matn')
        let render = nusxa.getElementById('cards')

        titleText.innerText = qator.title
        list.appendChild(nusxa)
    })
}
Yaratish(plans)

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

    time.innerText = `${ soat }:${ minut }:${ sekund }`
    kun.innerText = `📅${ date }.${ month }.${ year }`
},1000)