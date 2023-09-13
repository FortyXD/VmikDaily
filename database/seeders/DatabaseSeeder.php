<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Schedule;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

//         \App\Models\User::factory()->create([
//             'name' => 'Forty',
//             'email' => 'mais06062005@gmail.com',
//             'password' => Hash::make('123456789')
//         ]);
        Schedule::create([
            'date_of_lesson' => 1,
            'start_end'=>'8.45 – 10.20',
            'lesson_number' => 1,
            'name'=>'Алгоритмы и алгоритмические языки',
            'location' => 'П-6',
            'teacher' => 'профессор Белеванцев Андрей Андреевич'
        ]);
        Schedule::create([
            'date_of_lesson' => 1,
            'start_end'=>'10.30 – 12.05',
            'lesson_number' => 2,
            'name'=>'Английский язык',
            'location' => '73 / 735',
            'teacher' => 'Шубина Ю.В. / Бим М.М. '
        ]);

        Schedule::create([
            'date_of_lesson' => 1,
            'start_end'=>'12.50 – 14.25',
            'lesson_number' => 3,
            'name'=>'Математический анализ',
            'location' => '606',
            'teacher' => 'Лапонин В.С.'
        ]);
        Schedule::create([
            'date_of_lesson' => 1,
            'start_end'=>'15.00 - 16.30',
            'lesson_number' => 4,
            'name'=>'Физическая культура',
            'location' => '-',
            'teacher' => '-'
        ]);


        Schedule::create([
            'date_of_lesson' => 2,
            'start_end'=>'10.30 – 12.05',
            'lesson_number' => 2,
            'name'=>'Алгебра и геометрия',
            'location' => 'П-6',
            'teacher' => 'академик РАН Тыртышников Евгений Евгеньевич'
        ]);

        Schedule::create([
            'date_of_lesson' => 2,
            'start_end'=>'12.50 – 14.25',
            'lesson_number' => 3,
            'name'=>'Математический анализ',
            'location' => 'П-6',
            'teacher' => 'профессор Садовничая Инна Викторовна'
        ]);

        Schedule::create([
            'date_of_lesson' => 2,
            'start_end'=>'14.35 – 16.10',

            'lesson_number' => 4,
            'name'=>'Алгебра и геометрия',
            'location' => '682',
            'teacher' => 'Руднев С.Г.'
        ]);

        Schedule::create([
            'date_of_lesson' => 2,
            'start_end'=>'16.20 – 17.55',
            'lesson_number' => 5,
            'name'=>'Практикум на ЭВМ',
            'location' => 'МЗ-0',
            'teacher' => 'Цыбров Е.Г. Кулагин А.В '
        ]);

        Schedule::create([
            'date_of_lesson' => 3,
            'start_end'=>'8.45 – 10.20',

            'lesson_number' => 1,
            'name'=>'Алгоритмы и алгоритмические языки',
            'location' => 'П-6',
            'teacher' => 'профессор Белеванцев Андрей Андреевич'
        ]);

        Schedule::create([
            'date_of_lesson' => 3,
            'start_end'=>'10.30 – 12.05',
            'lesson_number' => 2,
            'name'=>'Математический анализ',
            'location' => '606',
            'teacher' => 'Лапонин В.С.'
        ]);


        Schedule::create([
            'date_of_lesson' => 3,
            'start_end'=>'12.50 – 14.25',
            'lesson_number' => 3,
            'name'=>'Английский язык',
            'location' => '735 / 71',
            'teacher' => 'Шубина Ю.В. / Бим М.М. '
        ]);

        Schedule::create([
            'date_of_lesson' => 3,
            'start_end'=>'14.35 – 16.10',
            'lesson_number' => 4,
            'name'=>'Межфакультетские курсы',
            'location' => '-',
            'teacher' => '-'
        ]);

        Schedule::create([
            'date_of_lesson' => 3,
            'lesson_number' => 5,
            'start_end'=>'16.20 – 17.55',
            'name'=>'Межфакультетские курсы',
            'location' => '-',
            'teacher' => '-'
        ]);

        Schedule::create([
            'date_of_lesson' => 4,
            'start_end'=>'8.45 – 10.20',
            'lesson_number' => 1,
            'name'=>'Алгебра и геометрия',
            'location' => 'П-6',
            'teacher' => 'академик РАН Тыртышников Евгений Евгеньевич'
        ]);

        Schedule::create([
            'date_of_lesson' => 4,
            'start_end'=>'10.30 – 12.05',
            'lesson_number' => 2,
            'name'=>'Математический анализ',
            'location' => 'П-6',
            'teacher' => 'профессор Садовничая Инна Викторовна'
        ]);

        Schedule::create([
            'date_of_lesson' => 4,
            'start_end'=>'12.50 – 14.25',
            'lesson_number' => 3,
            'name'=>' История России',
            'location' => '523',
            'teacher' => 'Чубыкин И.В.'
        ]);

        Schedule::create([
            'date_of_lesson' => 4,
            'start_end'=>'14.35 – 16.10',
            'lesson_number' => 4,
            'name'=>'Алгебра и геом.',
            'location' => '606',
            'teacher' => 'Руднев С.Г.'
        ]);

        Schedule::create([
            'date_of_lesson' => 4,
            'start_end'=>'16.20 – 17.55',
            'lesson_number' => 5,
            'name'=>'История России',
            'location' => 'П-6',
            'teacher' => 'доцент Чубыкин Игорь Валерьевич'
        ]);

        Schedule::create([
            'date_of_lesson' => 5,
            'start_end'=>'9.00 – 10.30',
            'lesson_number' => 1,
            'name'=>'Физическая культура',
            'location' => '-',
            'teacher' => '-'
        ]);

        Schedule::create([
            'date_of_lesson' => 5,
            'start_end'=>'10.40 – 12.15',
            'lesson_number' => 2,
            'name'=>' Безопасность жизнедеятельности',
            'location' => '607',
            'teacher' => '-'
        ]);

        Schedule::create([
            'date_of_lesson' => 5,
            'start_end'=>'12.50 – 14.25',
            'lesson_number' => 3,
            'name'=>'Практикум на ЭВМ ',
            'location' => 'МЗ-0',
            'teacher' => 'Цыбров Е.Г. / Кулагин А.В'
        ]);

    }
}
