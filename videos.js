/* Список всех роликов. Его читают обе страницы: основной сайт и портфолио для работодателей (reel/).
   src — файл ролика; poster — обложка; ig — ссылка на Instagram (вместо файла); views — просмотры, например "12,4 тыс."
   cat: "cartoon" — «Мультики», "cinema" — «Кинематограф»
   series — имя сериала: такие ролики встают в один ряд; project: true — подпись «Проект», а не «Сериал»
   soon: true — карточка «скоро» без видео */
window.VIDEOS = [
  { t:"Первая медсестра в истории ислама", src:"video/gu1.mp4", poster:"video/gu1.webp", cat:"cinema", series:"Гордость Уммы", project:true },
  { t:"Мусульманин поймал радугу", src:"video/gu2.mp4", poster:"video/gu2.webp", cat:"cinema", series:"Гордость Уммы", project:true },
  { t:"Открытие за 300 лет до Европы", src:"video/gu3.mp4", poster:"video/gu3.webp", cat:"cinema", series:"Гордость Уммы", project:true },
  { t:"1 серия", src:"video/umar1.mp4", poster:"video/umar1.webp", cat:"cartoon", series:"Умар" },
  { t:"2 серия", src:"video/umar2.mp4", poster:"video/umar2.webp", cat:"cartoon", series:"Умар" },
  { t:"3 серия", src:"video/umar3.mp4", poster:"video/umar3.webp", cat:"cartoon", series:"Умар" },
  { t:"4 серия", src:"video/umar4.mp4", poster:"video/umar4.webp", cat:"cartoon", series:"Умар" },
  { t:"1 серия", src:"video/boy1.mp4", poster:"video/boy1.webp", cat:"cartoon", series:"История мальчика" },
  { t:"2 серия", src:"video/boy3.mp4", poster:"video/boy3.webp", cat:"cartoon", series:"История мальчика" },
  { t:"3 серия", poster:"video/boy3.webp", cat:"cartoon", series:"История мальчика", soon:true },
  { t:"Онлайн-урок", src:"video/boy2.mp4", poster:"video/boy2.webp", cat:"cartoon" },
  { t:"Пакет с пакетами есть у всех", src:"video/m8.mp4", poster:"video/m8.webp", cat:"cartoon" },
  { t:"Лавка кукол", src:"video/m7.mp4", poster:"video/m7.webp", cat:"cartoon" },
  { t:"Сказка перед сном", src:"video/m6.mp4", poster:"video/m6.webp", cat:"cartoon" },
  { t:"Честный торговец", src:"video/m4.mp4", poster:"video/m4.webp", cat:"cartoon" },
  { t:"Мечеть своими руками", src:"video/m5.mp4", poster:"video/m5.webp", cat:"cartoon" },
  { t:"Потерянный кошелёк", src:"video/v3.mp4", poster:"video/v3.webp", cat:"cartoon" },
  { t:"Добро возвращается", src:"video/v2.mp4", poster:"video/v2.jpg", cat:"cartoon" },
  { t:"Основы единобожия", src:"video/k1.mp4", poster:"video/k1.webp", cat:"cinema", series:"Лукман" },
  { t:"Благое отношение к родителям", src:"video/k2.mp4", poster:"video/k2.webp", cat:"cinema", series:"Лукман" },
  { t:"Ничто не скроется", src:"video/k3.mp4", poster:"video/k3.webp", cat:"cinema", series:"Лукман" },
  { t:"Уютный вечер дома", src:"video/v1.mp4", poster:"video/v1.jpg", cat:"cinema" },
  { t:"В следующий раз", cat:"cinema", ig:"https://www.instagram.com/share/BAVtRVKldk", poster:"video/ig1.webp", fit:true, views:"" },
  { t:"Харам легче", cat:"cinema", ig:"https://www.instagram.com/share/_xN72MukB", poster:"video/ig2.webp", views:"" },
  { t:"Двери покаяния", cat:"cinema", ig:"https://www.instagram.com/share/BBc977Wbe1", poster:"video/ig3.webp", views:"" }
];
