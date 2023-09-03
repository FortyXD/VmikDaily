import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router-dom";
import { Accordion } from 'react-bootstrap-accordion'
import ImageSaw from "../com/ImageSaw.jsx";
import 'react-bootstrap-accordion/dist/index.css'

function UsefullLink(props) {
    const navigate = useNavigate();
    const [data,SetData] = useState(null);

   async function getUseLink() {
       let datas = (await axios.get('/UsefullLinkGet')).data
       SetData(datas)
    }

    useEffect(()=>{
        getUseLink()
    },[])
    function goto() {
      navigate('/createnewlink')
    }
    return (
        <div>
            <h1>Полезные ссылки</h1>
            <button onClick={()=>{
goto()
            }} className={'btn btn-primary'}>Добавить евент</button>

            {data!==null &&
                <div>
                {data.map(o=>
                    <div key={o.id} className='my-2'>

                    <Accordion title={o.name} >
                            {o.body}

                            <ImageSaw Photolink={o.link}/>


                        {o.link_1!=null || o.link_2!=null?<div className='my-2'>
                            Приложенные файлы
                            <div className='w-100 d-flex  align-items-center my-3'>
                                {o.link_1!=null? <a  href={o.link_2}>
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
                            <button className={'btn btn-danger'} onClick={()=>{
                                navigate('/usefull/edit/'+o.id)
                            }}>Изменить</button>
                        </div>


                    </Accordion>
                </div>)


                }
            </div>
            }

        </div>
    );
}

export default UsefullLink;
