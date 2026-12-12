# VmikDaily

[English](#english) | [Русский](#русский)

## English

VmikDaily is a web application for students of the Faculty of Computational Mathematics and Cybernetics (CMC) at Lomonosov Moscow State University. It brings class schedules, homework assignments, deadlines, and useful academic links together in one place.

### Features

- View the class schedule for a selected day or the full schedule.
- View upcoming homework assignments grouped by deadline.
- Add, edit, and delete homework assignments and useful links.
- Attach links to homework assignments and academic resources.
- Sign in using an existing account.

### Tech stack

- **Frontend:** React, Redux Toolkit, Bootstrap, Sass, Vite.
- **Backend:** PHP, Laravel.
- **Database:** MySQL.

### Local setup

Requirements: PHP 8.1+, Composer, Node.js, npm, and MySQL.

```bash
git clone https://github.com/FortyXD/VmikDaily.git
cd VmikDaily
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Create a MySQL database and configure its connection in `.env`, then run:

```bash
php artisan migrate
php artisan serve
```

In a separate terminal, start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:8000`. Public account registration is disabled, so an existing account is required to sign in.

---

## Русский

VmikDaily — веб-приложение для студентов факультета вычислительной математики и кибернетики (ВМК) МГУ имени М. В. Ломоносова. Оно объединяет расписание занятий, домашние задания, сроки их сдачи и полезные учебные ссылки в одном месте.

### Возможности

- Просмотр расписания занятий на выбранный день или всего расписания.
- Просмотр предстоящих домашних заданий с группировкой по срокам сдачи.
- Добавление, редактирование и удаление домашних заданий и полезных ссылок.
- Прикрепление ссылок к домашним заданиям и учебным материалам.
- Вход в систему с использованием существующей учётной записи.

### Стек технологий

- **Frontend:** React, Redux Toolkit, Bootstrap, Sass, Vite.
- **Backend:** PHP, Laravel.
- **База данных:** MySQL.

### Локальный запуск

Необходимы PHP 8.1+, Composer, Node.js, npm и MySQL.

```bash
git clone https://github.com/FortyXD/VmikDaily.git
cd VmikDaily
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Создайте базу данных MySQL и укажите параметры подключения в `.env`, затем выполните:

```bash
php artisan migrate
php artisan serve
```

В отдельном терминале запустите сервер разработки клиентской части:

```bash
npm run dev
```

Откройте `http://localhost:8000`. Открытая регистрация отключена, поэтому для входа необходима существующая учётная запись.
