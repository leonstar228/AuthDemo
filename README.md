# AuthDemo

## Запуск і перевірка доступу до завдань

Після розпакування відкрийте термінал у папці з `package.json` і виконайте

```sh
npm ci
npm run web
```

1. Відкрийте `/task-list` за адресою, яку показує Expo. Без входу з’явиться форма авторизації.
2. Натисніть **Create one** і зареєструйте тестового користувача. У профілі відкрийте **My tasks**.
3. Додайте завдання, натисніть на нього, щоб позначити виконаним, або натисніть **×**, щоб видалити.
4. Натисніть **Logout**. Кнопка «Назад» не повинна повертати до списку. Увійдіть знову в тій самій вкладці, щоб побачити свої завдання.

Це навчальний приклад із клієнтською перевіркою доступу в `src/app/_layout.tsx`. Облікові записи й завдання зберігаються в пам’яті до перезавантаження сторінки чи перезапуску застосунку. Використовуйте лише тестові паролі.

## Expo

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
