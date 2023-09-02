<?php

namespace App\Http\Controllers;

use App\Models\Schedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ScheduleController extends Controller
{
    public function GetTodaySchedule(Request $request){
        $day = $request->validate(['date'=>'nullable'])['date'];
        if (Auth::user()){
            return Schedule::where('date_of_lesson',$day)->orderBy('lesson_number','ASC')->get();

        }
        else{
            return null;
        }
    }
    public function GetSchedule(){
        if (Auth::user()){
            $data = Schedule::orderBy('date_of_lesson','ASC')->orderBy('lesson_number','ASC')->get();
            $mass = [];
            $tempstart = 1;
            $tempmass = [];
            foreach ($data as $r){
                if ($r['date_of_lesson']== $tempstart){
                    array_push($tempmass, $r);
                }
                else{
                    $tempstart = $r['date_of_lesson'];
                    if (count($tempmass)!==0){
                        array_push($mass,$tempmass);

                    }
                    $tempmass = [];
                    array_push( $tempmass,$r);

                }
            }
             array_push($mass,$tempmass);
            return $mass;
        }
    }
}
