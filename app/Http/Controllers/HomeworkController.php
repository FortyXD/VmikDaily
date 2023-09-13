<?php

namespace App\Http\Controllers;

use App\Models\Homework;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use function Symfony\Component\String\s;

class HomeworkController extends Controller
{
    public function FindHomework(Request $request){
        $id = $request->validate(['id'=>'nullable'])['id'];
        return Homework::where('id',$id)->first();
    }
    public function  UpdateNewHomework(Request $request){
        $data = $request->validate(['id'=>'nullable','name'=>'nullable','body'=>'nullable','Link'=>'nullable','date'=>'nullable', 'Link1'=>'nullable','Link2'=>'nullable']);
        Homework::where('id',$data['id'])->update([
            'name'=>$data['name'],
            'body'=>$data['body'],
            'last_day'=>$data['date'],
            'link'=>$data['Link'],
            'link_1'=>$data['Link1'],
            'link_2'=>$data['Link2']
        ]);

    }
    public function DeleteHomework(Request $request){
        $id = $request->validate(['id'=>'nullable'])['id'];
        Homework::where('id',$id)->delete();
        return 0;

    }
    public function GetAllHomework(){
        $data =  Homework::where('last_day','>=',Carbon::now()->format('Y-m-d'))->orderBy('last_day','ASC')->get();
        $mass = [];
        if (count($data)==0){
            return [];
        }
        $tempstart = $data[0]['last_day'];
        $tempmass = [];
        foreach ($data as $r){
            if ($r['last_day']== $tempstart){
                array_push($tempmass, $r);
            }
            else{
                $tempstart = $r['last_day'];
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
    public function CreateNewHomework(Request $request){
    $data = $request->validate(['name'=>'nullable','body'=>'nullable','Link'=>'nullable','date'=>'nullable','Link1'=>'nullable','Link2'=>'nullable']);
    Homework::create([
        'id_creator'=>Auth::id(),
        'name'=>$data['name'],
        'body'=>$data['body'],
        'last_day'=>$data['date'],
        'link'=>$data['Link'],
        'link_1'=>$data['Link1'],
        'link_2'=>$data['Link2']
    ]);
    return 0;
    }
}
