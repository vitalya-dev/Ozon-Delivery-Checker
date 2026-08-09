// ==UserScript==
// @name         Ozon Delivery Checker
// @namespace    https://violentmonkey.github.io
// @version      1.0.1
// @description  Автоматическая проверка доступности оформления заказа на Ozon
// @match        https://www.ozon.ru/*
// @grant        GM_xmlhttpRequest
// @grant        GM_notification
// @run-at       document-idle
// ==/UserScript==

async function initScript() {
  console.log('[Ozon Checker] Запуск', {
    url: location.href,
    topWindow: window === window.top,
    time: new Date().toISOString()
  });
  setTimeout(checkAndAct, 50000);
}

function notifyUser() {
  console.log('[Ozon Checker] Запускаем уведомления!');
  // 3. Уведомление на телефон через POST-запрос к ntfy.sh
  // ВАЖНО: Замени 'ozon_alert_12345' на свое уникальное, сложное имя канала!
  const ntfyTopic = 'ozon_alert_12345'; 
  
  GM_xmlhttpRequest({
    method: 'POST',
    url: `https://ntfy.sh/${ntfyTopic}`,
    data: '🔥 Доставка на Ozon доступна! Скорее в корзину!',
    headers: {
      "Title": "Ozon Checker",
      "Priority": "high",
      "Tags": "fire"
    },
    onload: function (response) {
      console.log('[Ozon Checker] Уведомление на телефон (ntfy) успешно отправлено');
    },
    onerror: function (error) {
      console.log('[Ozon Checker] Ошибка при отправке уведомления:', error);
    }
  });
}

function checkAndAct() {
  const state = checkPageState();

  switch (state) {
    case 'IN_CART':
      console.log('[Ozon Checker] Находимся в корзине. Ищем кнопку оформления...');
      clickCheckoutButton();
      // Если переход произошёл — таймер исчезнет при загрузке новой страницы.
      // Если Ozon проигнорировал клик — попробуем снова.
      setTimeout(checkAndAct, 15000);
      break;

    case 'ERROR_ADDRESS':
      console.log('[Ozon Checker] Обнаружена ошибка адреса. Возвращаемся в корзину...');
      window.location.href = 'https://www.ozon.ru/cart';
      break;

    case 'SUCCESS_CHECKOUT':
      console.log('[Ozon Checker] Успех! Перешли на оформление заказа!');
      notifyUser();
      break;

    default:
      // Если мы на другой странице (например, страница загрузки), просто ждем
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

// // Запуск после полной загрузки страницы
// window.addEventListener('load', initScript);

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initScript();
} else {
  window.addEventListener('DOMContentLoaded', initScript);
}