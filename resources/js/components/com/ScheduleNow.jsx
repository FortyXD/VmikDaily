import React, {useEffect, useState} from 'react';

function ScheduleNow(props) {
    const [data,setData] = useState(null);

    async function GetScheduleNow(){
        let date = new Date();
        let temp =  (await axios.post('/GetTodaySchedule', {
            date: date.getDay()
        })).data
        temp.forEach(r=>{
            switch (r.lesson_number){
                case 1: r.lesson_number = '8:45'
                    break
                case 2: r.lesson_number = '10:30'
                    break
                case 3: r.lesson_number = '12:50'
                    break
                case 4: r.lesson_number = '15:00'
                    break
                case 5: r.lesson_number = '16:20'
                    break

            }
        })
        setData(temp)
    }

    useEffect(()=>{
        GetScheduleNow()
    },[])
    return (
        <div>
            {data!==null && <div>
                <h1>Расписание сегодня</h1>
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
                    {data.map((r)=>
                        <tr key={r.id}>
                            <th scope="row">{r.lesson_number}</th>
                            <td>{r.name}</td>
                            <td>{r.teacher}</td>
                            <td>{r.location}</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>}
        </div>
    );
}

export default ScheduleNow;
