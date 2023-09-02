import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from "react-router-dom";
import UploadPhoto from "../com/UploadPhoto.jsx";
import axios from "axios";

function EditNewLink(props) {

    const [name,Setname] = useState('');
    const [body,Setbody] = useState('');
    const [Link1,SetLink1] = useState('');
    const [Link2,SetLink2] = useState('');
    const  [Link,SetLink] = useState('')
    const {id} = useParams();
    const navigate = useNavigate();

    async function findData (){
      let data = (await axios.post('/FindLink', {
          id: id
      })).data
        Setname(data.name)
        Setbody(data.body)
        SetLink1(data.link_1)
        SetLink(data.link)
        SetLink2(data.link_2)
    }
    async function DeleteData(){
       await axios.post('/DeleteLink',{
           id:id
       })
        navigate('/usefull')
    }
    async function UpdateData(){
        await axios.post('/UpdateLink',{
            id:id,
            name:name,
            body:body,
            Link1:Link1,
            Link2:Link2,
            Link:Link
        })
        navigate('/usefull')

    }
    useEffect(()=>{
        findData()
    },[])




    return (
        <div className={'p-3'}>
            <h1>Обновление новое событие</h1>
            <div className='content mx-lg-4'>
                <div className="mb-3">
                    <label  className="form-label">Название</label>
                    <input type="text" value={name} onChange={event => Setname(event.target.value)} className="form-control"/>

                </div>
                <div className="mb-3">
                    <label  className="form-label">Основной текст</label>
                    <textarea rows="8"   value={body} onChange={event => Setbody(event.target.value)}  className="form-control"/>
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


                <button  onClick={()=>{
                    UpdateData();
                }} className="btn btn-primary">Обновить</button>
                <button  onClick={()=>{
                    DeleteData();
                }} className="btn btn-danger">Удалить</button>
            </div>
        </div>
    );
}

export default EditNewLink;
