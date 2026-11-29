export const contact = {
  phone: 'tel:+79026510696',
  displayPhone: '+7 (902) 651-06-96',
  telegram: 'https://t.me/stilist34Daria',
  max: 'https://max.ru/u/f9LHodD0cOLlk1PVFWBHn9DfjpB_XzDGiTlZq32diY49nbKdpDPxpc2RhuE',
  whatsapp: 'https://wa.me/79026510696',
  vk: 'https://vk.ru/id99682822',
  instagram: 'https://www.instagram.com/pavlova_volshebstvo?igsh=bXJvM2dzNThqamJu',
  map: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Волгоград, проспект Ленина, 102'),
};

export const services = [
  { id: 'color', name: 'Окрашивание', price: '3 500 ₽', image: 'pigments.jpg', text: 'Подбор оттенка, окрашивание и рекомендации по уходу дома.', note: 'При первом визите — спа-уход Karseell и разбор домашнего ухода.' },
  { id: 'extensions', name: 'Наращивание волос', price: '8 000 ₽', image: 'color-swatches.jpg', text: 'Подбор длины, объёма и оттенка прядей.' },
  { id: 'treatment', name: 'Ботокс, кератин и нанопластика', price: '2 500 ₽', image: 'care-after.png', text: 'Процедуры для гладкости и блеска. Подходящий состав Дарья подскажет после консультации.' },
  { id: 'brows', name: 'Оформление бровей', price: '800 ₽', text: 'Подбор формы и оттенка.' },
  { id: 'care', name: 'Профессиональный уход', price: '500 ₽', image: 'care.jpg', text: 'Подбор средств для домашнего ухода.' },
];

export const work = [
  { id: 'extensions', name: 'Наращивание', note: 'Длина и объём', before: 'length-before.jpg', after: 'length-after.jpg', beforePosition: '50% 71%', afterPosition: '50% 48%' },
  { id: 'treatment', name: 'Ботокс и кератин', note: 'Гладкость и блеск', before: 'care-before.png', after: 'care-after.png', beforePosition: '50% 33%', afterPosition: '50% 27%' },
];

export const courses = [
  {
    id: 'color', name: 'Колористика с нуля', duration: '3 дня', price: '30 000 ₽', image: 'pigments.jpg',
    text: 'Для тех, кто начинает с нуля и хочет уверенно работать с цветом.',
    program: ['Теория цвета и восприятие оттенков', 'Смешивание и нанесение красителей', 'Коррекция цвета и работа с разными типами волос', 'Подбор оттенка под запрос клиента', 'Современные техники окрашивания'],
  },
  {
    id: 'reconstruction', name: 'Реконструкция волос', duration: '1 день', price: '12 000 ₽', image: 'care.jpg',
    text: 'Кератиновое выпрямление и ботокс для волос.',
    program: ['Основы кератинового выпрямления и ботокса', 'Диагностика и подготовка волос', 'Нанесение и обработка составов', 'Уход после процедуры', 'Ответы на частые вопросы клиентов'],
  },
  {
    id: 'extensions', name: 'Наращивание волос', duration: '1 день', price: '12 000 ₽ за день', image: 'color-swatches.jpg',
    text: 'От подбора прядей до рекомендаций по уходу.',
    program: ['Основы технологии наращивания', 'Методы и техники наращивания', 'Подбор волос для клиента', 'Домашний уход после процедуры', 'Продвижение услуг мастера'],
  },
];

export const prizes = [
  '500 бонусных рублей на первый визит',
  'Тканевая маска для лица',
  'Спа-уход при окрашивании',
  'Укладка при окрашивании',
  'Скидка на комплекс бровей',
  '−50% на холодное восстановление',
  '−20% на технику в студии',
  'Подарок при покупке ухода в студии',
];
