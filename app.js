document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM загружен, начинаем инициализацию...');

  // Проверка доступности VK Bridge
  if (typeof vkBridge === 'undefined') {
    console.error('VK Bridge не загружен!');
    alert('Ошибка: VK Bridge не загружен. Проверьте подключение скрипта в index.html');
    return;
  }

  console.log('VK Bridge доступен, инициализируем...');

  // Инициализация VK Bridge
  vkBridge.send('VKWebAppInit')
    .then((data) => {
      console.log('VK Bridge инициализирован успешно:', data);
      setupAuthButton();
    })
    .catch((error) => {
      console.error('Ошибка инициализации VK Bridge:', error);
      alert('Ошибка инициализации приложения. Проверьте соединение.');
    });
});

function setupAuthButton() {
  const authBtn = document.getElementById('auth-btn');

  if (!authBtn) {
    console.error('Кнопка авторизации не найдена!');
    return;
  }

  authBtn.addEventListener('click', async () => {
    try {
      console.log('Кнопка нажата, запрашиваем авторизацию...');
      const authResponse = await vkBridge.send('VKWebAppGetAuthToken', {
        app_id: 54531903, // ЗАМЕНИТЕ НА ВАШ ID
        scope: 'audio,video,offline'
      });
      console.log('Права получены:', authResponse);

      const user = await vkBridge.send('VKWebAppGetUserInfo');
      document.getElementById('user-info').innerHTML =
        `Привет, ${user.first_name} ${user.last_name}!`;
      document.getElementById('mining-status').style.display = 'block';
      alert('Авторизация успешна!');
    } catch (error) {
      console.error('Ошибка авторизации:', error);
      alert('Ошибка авторизации: ' + error.message);
    }
  });
}
