import React, {useState} from 'react';
import {useNavigate} from "react-router-dom";
import UploadPhoto from "../com/UploadPhoto.jsx";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";


function HomeworkCreate() {

    const [name,Setname] = useState('');
    const [body,Setbody] = useState('');
    const  [Link,SetLink] = useState('');
    const navigate = useNavigate();
    const [startDate, setStartDate] = useState(new Date());

    function Create() {


        axios.post('/CreateNewHomework',{
            name:name,
            body:body,
            Link:Link,
            date: startDate.getFullYear() + '-'+ (startDate.getMonth()+1) + '-' + startDate.getDate()
        })
        navigate('/homework')
    }

    return (
        <div className={'p-3'}>
            <h1>Создать новую Домашнюю работу</h1>
            <div className='content mx-lg-4'>
                <div className="mb-3">
                    <label  className="form-label">Название предмета</label>
                    <input type="text" value={name} onChange={event => Setname(event.target.value)} className="form-control"/>

                </div>
                <div className="mb-3">
                    <label  className="form-label">Домашняя работа</label>
                    <textarea rows="8"   value={body} onChange={event => Setbody(event.target.value)}  className="form-control"/>
                </div>
                <div className="mb-3 d-block">
                    <label  className="form-label d-block">Дата выполнения</label>
                    <DatePicker className={'d-block form-control w-100'} selected={startDate} onChange={(date) => setStartDate(date)} />
                </div>


                <UploadPhoto SetLink={SetLink} />

                <button type="submit" onClick={()=>{
                    Create();
                }} className="btn btn-primary">Создать</button>

            </div>
        </div>
    );
}

export default HomeworkCreate;
