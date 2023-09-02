<?php

namespace App\Http\Controllers;

use App\Models\UseLink;
use Illuminate\Http\Request;

class UseLinkController extends Controller
{
    public function UpdateLink(Request $request){
        $data = $request->validate(['id'=>'nullable','name'=>'nullable','body'=>'nullable','Link1'=>'nullable','Link2'=>'nullable','Link'=>'nullable']);
        UseLink::where('id',$data['id'])->update([
            'name'=>$data['name'],
            'body'=>$data['body'],
            'link_1'=>$data['Link1'],
            'link_2'=>$data['Link2'],
        ]);
        return 0 ;
    }
    public function FindLink(Request $request){
        $id = $request->validate(['id'=>'nullable'])['id'];
        return UseLink::where('id',$id)->first();
    }
    public function DeleteLink(Request $request){
        $id = $request->validate(['id'=>'nullable'])['id'];
        UseLink::where('id',$id)->delete();
    return 0;
    }
    public function GetUsefullLinks(){
        return UseLink::all();
    }
    public function CreateNewLink(Request $request){
        $data = $request->validate(['name'=>'nullable','body'=>'nullable','Link1'=>'nullable','Link2'=>'nullable','Link'=>'nullable']);
        UseLink::create([
            'name'=>$data['name'],
            'body'=>$data['body'],
            'link_1'=>$data['Link1'],
            'link_2'=>$data['Link2'],
            'link'=>$data['Link']

        ]);

    }
}
