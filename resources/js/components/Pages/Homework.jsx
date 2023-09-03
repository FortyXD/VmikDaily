import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import ImageSaw from "../com/ImageSaw.jsx";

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
                        <div key={o.id} className="card">
                            <div className="card-body">
                                <h5 className="card-title font-weight-bold">{o.name}</h5>
                                <p className="card-text">{o.body}</p>
                                {o.link !== null&& <ImageSaw Photolink={o.link}/>}
                                <button className={'btn btn-warning'} onClick={()=>{
                                    navigate(('edit/'+o.id))
                                }}>Edit</button>
                            </div>
                        </div>)
                        }

                </div>)}
            </div>}

        </div>
    );
}

export default Homework;
