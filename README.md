# Study UI Kit

Библиотека React-компонентов с типографикой, формами, навигацией, обратной связью и оверлеями. В Storybook можно менять параметры, переключать тему и проверять взаимодействие с клавиатуры.

## Запуск

Для разработки нужны Node.js 22.13+ LTS или 24+ и pnpm 10.33.2. Команды выполняются в каталоге с `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm storybook
```

Storybook по умолчанию открывается на порту 6006. Статическую версию создаёт `pnpm build-storybook` в `storybook-static/`.

## Использование пакета

Из корня проекта выполните `npm pack`, чтобы собрать библиотеку и создать архив. Команда `npm pack --dry-run` покажет его содержимое, а `npm publish` соберёт и опубликует пакет в npm.

В React-приложении с React DOM установите созданный архив, например командой `pnpm add ./study-ui-kit-0.1.0.tgz`. В него входят ESM-модуль, декларации TypeScript, стили и SVG-спрайт. React и React DOM предоставляет приложение.

```tsx
import { Button, Card, ThemeProvider, ThemeSwitcher } from 'study-ui-kit';
import 'study-ui-kit/styles.css';

export function Example() {
  return (
    <ThemeProvider>
      <ThemeSwitcher />
      <Card
        title="Общее пространство"
        description="Все задачи команды в одном месте."
        actions={<Button asChild><a href="#details">Подробнее</a></Button>}
      />
    </ThemeProvider>
  );
}
```

Для кнопки с одной иконкой задайте `aria-label`. Полям передайте видимый `label` через `htmlFor` и `id` или доступное имя. Для групп радио задайте общий `name`.

## Темы и порталы

`ThemeProvider` задаёт палитру для своих дочерних элементов и подключает общий спрайт. Импортируйте CSS один раз в точке входа приложения. По умолчанию тема светлая. Для тёмной начальной темы передайте `defaultTheme="dark"`. Разместите `ThemeSwitcher` в любом месте внутри провайдера.

Для собственного переключателя используйте `const { theme, setTheme, toggleTheme } = useTheme()` внутри дочернего компонента. `theme` содержит `'light'` или `'dark'`, `setTheme('dark')` выбирает конкретную тему, а `toggleTheme()` переключает текущую. Если приложение хранит выбор пользователя, передайте его в `<ThemeProvider theme={theme} onThemeChange={setTheme}>`.

Для управления темой через HTML укажите `data-study-theme="light"` или `data-study-theme="dark"` на `html` или контейнере. Чтобы изменить акцент, переопределите `--sui-brand-primary-default`, `--sui-brand-primary-hover`, `--sui-brand-primary-click` на нужном тематическом контейнере. Шрифт настраивает `--sui-font`.

Modal, MiniMenu, MiniSelect и Tooltip помещают портал в ближайший тематический контейнер. При теме на `html` они используют `body`. Если локальный контейнер обрезает содержимое через `overflow` или `transform`, передайте `portalContainer` с той же темой за пределами обрезающего элемента. Примеры и размеры рассчитаны на обычный корневой шрифт 16 px. Библиотека оставляет управление размером корневого шрифта приложению.

## SSR и Next.js App Router

Импортируйте CSS в корневом layout и оберните его содержимое в `<ThemeProvider>`. Для первого рендера можно передать `defaultTheme` из cookie. Публичный ESM-вход содержит директиву `"use client"`. Из серверного компонента можно передать сериализуемые props и React-элементы. Обработчики, render-функции и вызовы `useTheme` разместите в компоненте с `'use client'`. Пакет не требует `transpilePackages`.

Icon выводит геометрию уже в серверном HTML. После гидратации экземпляры Icon используют общий спрайт. Технический компонент IconSprite возвращает владение спрайтом при размонтировании. В одной странице его могут использовать несколько React-корней.

## Иконки

Файлы находятся в `src/icons/svg/`. Для добавления иконки положите туда монохромный SVG с `viewBox` и уникальным именем. Для удаления уберите файл и обновите вызывающий код. `pnpm icons` обновляет спрайт, массив `iconNames` и тип `IconName`. `pnpm build` выполняет генерацию автоматически.

```tsx
import { Icon, type IconName } from 'study-ui-kit';

const name: IconName = 'calendar_20';
<Icon name={name} size={20} aria-label="Календарь" />;
```

Иконки наследуют `currentColor`. Внутри `ThemeProvider` достаточно отрисовать `Icon`. При самостоятельном подключении спрайта используйте `IconSprite` или файл `study-ui-kit/sprite.svg`.

## Проверки

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build-storybook
```
