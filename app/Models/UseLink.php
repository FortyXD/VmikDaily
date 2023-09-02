<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UseLink extends Model
{
    protected $fillable = ['name','body','link_1','link_2','link'];
    use HasFactory;
}
