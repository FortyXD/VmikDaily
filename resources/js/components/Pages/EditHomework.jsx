import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from "react-router-dom";
import axios from "axios";
import UploadPhoto from "../com/UploadPhoto.jsx";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function EditHomework(props) {
    const {id} = useParams();
    const navigate = useNavigate();
    const [name,Setname] = useState('');
    const [body,Setbody] = useState('');
    const  [Link,SetLink] = useState('');
    const [Link1,SetLink1] = useState('');
    const [Link2,SetLink2] = useState('');
    const [startDate, setStartDate] = useState(new Date());

   async function findData() {
       let data = (await axios.post('/FindHomework', {
           id: id
       })).data
       Setname(data.name)
       Setbody(data.body)
       SetLink1(data.link_1)
       SetLink(data.link)
       SetLink2(data.link_2)
       setStartDate(new Date(data.last_day))

   }

    useEffect(()=>{findData()},[])

    function Update() {

        axios.post('/UpdateNewHomework',{
            id:id,
            name:name,
            body:body,
            Link:Link,
            Link1:Link1,
            Link2:Link2,
            date: startDate.getFullYear() + '-'+ (startDate.getMonth()+1) + '-' + startDate.getDate()
        })
        navigate('/homework')
    }

    function Delete() {
        axios.post('/DeleteHomework',{
            id:id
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

                <div className="mb-3">
                    <label  className="form-label">Ссылка 1</label>
                    <input type="text" value={Link1} onChange={event => SetLink1(event.target.value)} className="form-control"/>

                </div>

                <div className="mb-3">
                    <label  className="form-label">Ссылка 2</label>
                    <input type="text" value={Link2} onChange={event => SetLink2(event.target.value)} className="form-control"/>
                </div>


                <button type="submit" onClick={()=>{
                    Update();
                }} className="btn btn-primary">Обновить</button>


                <button type="submit" onClick={()=>{
                    Delete();
                }} className="btn btn-danger">Удалить</button>

            </div>
        </div>
    );
}

export default EditHomework;
