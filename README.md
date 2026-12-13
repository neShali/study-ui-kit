# Study UI Kit

Библиотека из 25 React-компонентов с типографикой, формами, навигацией, обратной связью и оверлеями. В Storybook можно менять параметры, переключать тему и проверять взаимодействие с клавиатуры.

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
import { Button, Card, IconSprite } from 'study-ui-kit';
import 'study-ui-kit/styles.css';

export function Example() {
  return (
    <main data-study-theme="light">
      <IconSprite />
      <Card
        title="Общее пространство"
        description="Все задачи команды в одном месте."
        actions={<Button asChild><a href="#details">Подробнее</a></Button>}
      />
    </main>
  );
}
```

Для кнопки с одной иконкой задайте `aria-label`. Полям передайте видимый `label` через `htmlFor` и `id` или доступное имя. Для групп радио задайте общий `name`.

## Темы и порталы

Значения `light` и `dark` у атрибута `data-study-theme` переключают CSS-переменные. Атрибут можно поставить на `html` или на контейнер с частью интерфейса. По умолчанию действует светлая палитра. Чтобы изменить акцент, переопределите `--sui-brand-primary-default`, `--sui-brand-primary-hover`, `--sui-brand-primary-click` на нужном тематическом контейнере. Шрифт настраивает `--sui-font`.

Modal, MiniMenu, MiniSelect и Tooltip помещают портал в ближайший тематический контейнер. При теме на `html` они используют `body`. Если локальный контейнер обрезает содержимое через `overflow` или `transform`, передайте `portalContainer` с той же темой за пределами обрезающего элемента. Примеры и размеры рассчитаны на обычный корневой шрифт 16 px. Библиотека оставляет управление размером корневого шрифта приложению.

## SSR и Next.js App Router

Импортируйте CSS и отрисуйте `<IconSprite />` один раз в корневом layout. Публичный ESM-вход содержит директиву `"use client"`. Из серверного компонента можно передать сериализуемые props и React-элементы. Обработчики, render-функции и управление состоянием разместите в компоненте с `'use client'`. Пакет не требует `transpilePackages`.

Icon выводит геометрию уже в серверном HTML. После гидратации экземпляры Icon используют общий спрайт. Технический компонент IconSprite возвращает владение спрайтом при размонтировании. В одной странице его могут использовать несколько React-корней.

## Иконки

Файлы находятся в `src/icons/svg/`. Для добавления иконки положите туда монохромный SVG с `viewBox` и уникальным именем. Для удаления уберите файл и обновите вызывающий код. `pnpm icons` обновляет спрайт, массив `iconNames` и тип `IconName`. `pnpm build` выполняет генерацию автоматически.

```tsx
import { Icon, type IconName } from 'study-ui-kit';

const name: IconName = 'calendar_20';
<Icon name={name} size={20} aria-label="Календарь" />;
```

Иконки наследуют `currentColor`. Префикс символов вычисляется из выбранного набора. Приложению доступен также файл `study-ui-kit/sprite.svg`. Для обычного использования достаточно Icon и IconSprite.

## Проверки

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build-storybook
```

<details>
<summary>Лицензия MIT</summary>

MIT License

Copyright (c) the original authors and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

</details>
