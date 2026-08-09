// ==UserScript==
// @name         Ozon Delivery Checker
// @namespace    https://violentmonkey.github.io
// @version      1.0.0
// @description  Автоматическая проверка доступности оформления заказа на Ozon
// @match        https://www.ozon.ru/cart*
// @match        https://www.ozon.ru/gocheckout/*
// @grant        GM_xmlhttpRequest
// @grant        GM_notification
// @run-at       document-idle
// ==/UserScript==

function initScript() {
  console.log('[Ozon Checker] Скрипт успешно запущен!!!');

  const currentUrl = window.location.href;

  if (currentUrl.includes('/cart')) {
    console.log('[Ozon Checker] Находимся в корзине. Готовимся к проверке...');
  } else if (currentUrl.includes('/gocheckout/addressbook')) {
    console.log('[Ozon Checker] Обнаружен редирект на ошибку адреса/нагрузки.');
  } else if (currentUrl.includes('/gocheckout')) {
    console.log('[Ozon Checker] Успех! Перешли на страницу оформления!');
  }
}

// Запуск после полной загрузки страницы
window.addEventListener('load', initScript);