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


let time = document.getElementById('time')
let userName = document.getElementById('userName')
let year = document.getElementById('year')
let clocPic = document.getElementById('clock-img')
let exit = document.querySelector('.exit')
let modalCon = document.querySelector('.modal-con')
let knowTime = document.querySelector('.know-time')
let bomdod = document.getElementById('bomdod')
let peshin = document.getElementById('peshin')
let asir = document.getElementById('asir')
let shom = document.getElementById('shom')
let xufton = document.getElementById('xufton')
let day = document.getElementById('day')
let rejaBtn1 = document.getElementById('reja-btn1')
let rejaBtn2 = document.getElementById('reja-btn2')
let rejaBtn3 = document.getElementById('reja-btn3')
let rejaItem1 = document.getElementById('reja-item1')
let rejaItem2 = document.getElementById('reja-item2')
let rejaItem3 = document.getElementById('reja-item3')
let oldingiBtn = document.getElementById('oldingi-btn')
let keyingiBtn = document.getElementById('keyingi-btn')


setInterval(() => {
    const vaqt = new Date();
    const soat = vaqt.getHours().toString().padStart(2, "0")
    const minut = vaqt.getMinutes().toString().padStart(2, "0")
    const yil = vaqt.getFullYear().toString().padStart(2, '0')
    const oy = vaqt.getMonth() + 1;
    const sana = vaqt.getDate().toString().padStart(2, '0')
    const kun = vaqt.getDay().toString()
    const sekund = vaqt.getSeconds().toString().padStart(2, '0')
    knowTime.innerText = `${soat}:${minut}:${sekund}`
    time.innerText = `${soat}:${minut}:${sekund}`
    year.innerText = `${sana}.${oy.toString().padStart(2, '0')}.${yil}`

    if (kun == 1) {
        day.innerText = 'Dushanba'
    }
    else if (kun == 2) {
        day.innerText = 'Seshanba'
    }
    else if (kun == 3) {
        day.innerText = 'Chorshanba'
    } else if (kun == 4) {
        day.innerText = 'Payshanba'
    } else if (kun == 5) {
        day.innerText = 'Juma'
    } else if (kun == 6) {
        day.innerText = 'Shanba'
    } else if (kun == 7) {
        day.innerText = 'Yakshanba'
    }

}, 1000)
clocPic.addEventListener('click', () => {
    modalCon.style.display = 'flex'
})
exit.addEventListener('click', () => {
    modalCon.style.display = 'none'
})
rejaBtn1.addEventListener('click', () => {
    rejaBtn1.innerText = 'Bajarildi'
    rejaItem1.style.textDecoration = 'line-through'
})
rejaBtn2.addEventListener('click', () => {
    rejaBtn2.innerText = 'Bajarildi'
    rejaItem2.style.textDecoration = 'line-through'

})
rejaBtn3.addEventListener('click', () => {
    rejaBtn3.innerText = 'Bajarildi'
    rejaItem3.style.textDecoration = 'line-through'

})
let plan = document.querySelector('.plan')
let planText = document.querySelector('.plan-text')
let qadam = 0
plan.innerText = hikmatlar[qadam].text
planText.innerText = hikmatlar[qadam].author
oldingiBtn.addEventListener('click', () => {
    qadam--
    if (qadam < 0) {
        qadam = hikmatlar.length - 1 
    }
     plan.innerText = hikmatlar[qadam].text
    planText.innerText = hikmatlar[qadam].author
})
keyingiBtn.addEventListener('click', () => {
    qadam++
    if (qadam >= hikmatlar.length) {
        qadam = 0
    }
     plan.innerText = hikmatlar[qadam].text
    planText.innerText = hikmatlar[qadam].author
})
let qolganKunlar = document.getElementById('qolgan-kunlar')
