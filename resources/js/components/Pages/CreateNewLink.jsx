import React, {useState} from 'react';
import UploadPhoto from "../com/UploadPhoto.jsx";
import {useNavigate} from "react-router-dom";

function CreateNewLink(props) {
     const [name,Setname] = useState('');
     const [body,Setbody] = useState('');
     const [Link1,SetLink1] = useState('');
     const [Link2,SetLink2] = useState('');
    const  [Link,SetLink] = useState('');
    const navigate = useNavigate();

    function Create() {
        axios.post('/CreateNewLink',{
            name:name,
            body:body,
            Link1:Link1,
            Link2:Link2,
            Link:Link
        })
        navigate('/usefull')
    }

    return (
        <div className={'p-3'}>
            <h1>Создать новое событие</h1>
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


                <button type="submit" onClick={()=>{
                    Create();
                }} className="btn btn-primary">Создать</button>
            </div>
        </div>
    );
}

export default CreateNewLink;
