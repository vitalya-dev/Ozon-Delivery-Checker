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
  console.log('[Ozon Checker] Скрипт запущен, проверяем состояние...');

  const state = checkPageState();

  switch (state) {
    case 'IN_CART':
      console.log('[Ozon Checker] Находимся в корзине. Пробуем перейти к оформлению...');
      clickCheckoutButton();
      break;

    case 'ERROR_ADDRESS':
      console.log('[Ozon Checker] Обнаружена ошибка адреса (unavailable_default_address). Возвращаемся в корзину...');
      window.location.href = 'https://www.ozon.ru/cart';
      break;

    case 'SUCCESS_CHECKOUT':
      console.log('[Ozon Checker] Успех! Перешли на оформление заказа!');
      break;

    default:
      console.log('[Ozon Checker] Неизвестное состояние страницы:', window.location.href);
      break;
  }
}

function checkPageState() {
  const currentUrl = window.location.href;

  if (currentUrl.includes('unavailable_default_address')) {
    return 'ERROR_ADDRESS';
  }

  if (currentUrl.includes('/cart')) {
    return 'IN_CART';
  }

  if (currentUrl.includes('/gocheckout')) {
    return 'SUCCESS_CHECKOUT';
  }

  return 'UNKNOWN';
}

function clickCheckoutButton() {
  const buttons = Array.from(document.querySelectorAll('button, a'));
  const checkoutButton = buttons.find(el => el.textContent.includes('Перейти к оформлению'));

  if (checkoutButton) {
    console.log('[Ozon Checker] Кнопка найдена, нажимаем...');
    checkoutButton.click();
    return true;
  }

  console.log('[Ozon Checker] Кнопка оформления пока не найдена');
  return false;
}

// Запуск после полной загрузки страницы
window.addEventListener('load', initScript);