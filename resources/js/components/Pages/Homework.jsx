import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import ImageSaw from "../com/ImageSaw.jsx";
import {Accordion} from "react-bootstrap-accordion";

function Homework(props) {
    const navigate = useNavigate();
    const [data, setData] = useState(null);

    async function FindData() {
        let data = await axios.get('/GetAllHomework')
        setData(data.data)
    }

    useEffect(() => {
        FindData()
    }, [])
    return (
        <div className={'p-2'}>
            <button onClick={() => {
                navigate('/homework/create')
            }} className={'btn btn-primary'}>Добавить новое домашнее задание
            </button>
            <h1>Все домашние задания</h1>
            {data !== null && <div >
                {data.map(r => <div className={'mt-4'}>
                    <h1>{r[0].last_day}</h1>

                    {r.map(o =>
                        <Accordion title={o.name} >
                            {o.body}

                            <ImageSaw Photolink={o.link}/>


                            {o.link_1!=null || o.link_2!=null?<div className='my-2'>
                                Приложенные файлы
                                <div className='w-100 d-flex  align-items-center my-3'>
                                    {o.link_1!=null? <a  href={o.link_1}>
                                        <div className="card ">
                                            <div className="card-body  rounded-2 ">
                                                Ссылка 1
                                            </div>
                                        </div>
                                    </a> :''}
                                    {o.link_2!=null?  <a href={o.link_2}>
                                        <div className="card mx-4 ">
                                            <div className="card-body  rounded-2 ">
                                                Cылка 2
                                            </div>
                                        </div>
                                    </a>:''}
                                </div>

                            </div>:''}

                            <div>
                                <button className={'btn btn-warning'} onClick={()=>{
                                    navigate(('edit/'+o.id))
                                }}>изменить</button>
                            </div>


                        </Accordion>)}

                </div>)}
            </div>}

        </div>
    );
}

export default Homework;
