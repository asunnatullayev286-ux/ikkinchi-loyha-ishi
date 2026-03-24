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
    time.innerText = `${soat}:${minut}`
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
plan.innerText = plans[qadam].title
planText.innerText = plans[qadam].description
oldingiBtn.addEventListener('click', () => {
    qadam--
    if (qadam < 0) {
        qadam = plans.length - 1 
    }
     plan.innerText = plans[qadam].title
    planText.innerText = plans[qadam].description
})
keyingiBtn.addEventListener('click', () => {
    qadam++
    if (qadam >= plans.length) {
        qadam = 0
    }
     plan.innerText = plans[qadam].title
    planText.innerText = plans[qadam].description
})
let qolganKunlar = document.getElementById('qolgan-kunlar')
