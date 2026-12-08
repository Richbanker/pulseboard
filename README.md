# PulseBoard

[![Просмотры README](https://vbr.nathanchung.dev/badge?page_id=Richbanker.pulseboard&text=README_Views)](https://github.com/Richbanker/pulseboard)

Dashboard на React и TypeScript с имитацией потока данных через mock WebSocket. Проект показывает управление состоянием, обновление интерфейса по событиям и интерактивную визуализацию метрик.

## Демо

[Открыть публичное демо](https://pulseboard-delta.vercel.app/) · [Репозиторий со счётчиком переходов](https://rebrand.ly/richbanker-pulseboard)

## Возможности

- обновление данных через имитацию WebSocket-соединения;
- интерактивные графики на Recharts;
- хранение состояния через Zustand;
- отображение статуса подключения;
- адаптивный интерфейс;
- отдельная конфигурация сборки Webpack.

## Стек

- React 19;
- TypeScript;
- Zustand;
- Recharts;
- Tailwind CSS;
- mock-socket;
- Webpack.

## Архитектура

Приложение разделяет:

- слой получения событий;
- глобальное состояние;
- компоненты визуализации;
- отображение состояния соединения.

`mock-socket` используется для воспроизводимого локального сценария без внешнего backend-сервиса.

## Локальный запуск

```bash
git clone https://github.com/Richbanker/pulseboard.git
cd pulseboard
npm ci
npm run start
```

## Сборка

```bash
npm run build
```

## Что демонстрирует проект

- обработку имитируемого потока событий через `mock-socket`;
- проектирование dashboard-интерфейсов;
- интеграцию React с библиотекой графиков;
- управление состоянием без Redux;
- ручную настройку frontend-сборки.

## Проверки

```bash
npm run build
```

Автоматических тестов в текущей версии нет: существующая команда `npm test` является заглушкой и завершается с ошибкой.

## Статус

Проект используется как портфолио-пример интерфейса мониторинга. Следующее улучшение — добавить автоматические тесты и подключение к реальному WebSocket API.
