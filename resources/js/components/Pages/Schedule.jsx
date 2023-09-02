import React, {useEffect, useState} from 'react';
import data from "bootstrap/js/src/dom/data.js";

function Schedule(props) {
    const  [Data, setData] = useState(null);
    async function GetScheduleNow(){
        let temp =  (await axios.get('/GetSchedule')).data
        let arr = ['Понедельник',"Вторник","Среда", "Четверг", "Пятница", "Суббота"]
        temp.forEach(r=>{
            r[0].date_of_lesson = arr[r[0].date_of_lesson-1]

            r.forEach(res => {

                switch (res.lesson_number){
                    case 1: res.lesson_number = '8:45'
                        break
                    case 2: res.lesson_number = '10:30'
                        break
                    case 3: res.lesson_number = '12:50'
                        break
                    case 4: res.lesson_number = '15:00'
                        break
                    case 5: res.lesson_number = '16:20'
                        break

                }
            })

        })
        console.log(temp)
        setData(temp)
    }

    useEffect(()=>{
        GetScheduleNow()
    },[])
    return (
        <div>
            {Data!== null ?
                <div >

                    {Data.map(r=><div key={r.indexOf(Data)}>
                        <h1>{ r[0].date_of_lesson}</h1>

                        <table className="table table-striped">
                            <thead>
                            <tr>
                                <th scope="col">начало</th>
                                <th scope="col">Название</th>
                                <th scope="col">Учитель</th>
                                <th scope="col">где находиться</th>
                            </tr>
                            </thead>
                            <tbody>
                            {r.map((res)=>
                                <tr key={res.id}>
                                    <th scope="row">{res.lesson_number}</th>
                                    <td>{res.name}</td>
                                    <td>{res.teacher}</td>
                                    <td>{res.location}</td>
                                </tr>
                            )}
                            </tbody>
                        </table>

                    </div>)}
                </div>
               : <div>
                    spin
                </div>

            }

        </div>
    );
}

export default Schedule;
