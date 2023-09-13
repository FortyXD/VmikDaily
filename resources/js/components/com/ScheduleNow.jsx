import React, {useEffect, useState} from 'react';

function ScheduleNow(props) {
    const [data,setData] = useState(null);

    async function GetScheduleNow(){
        let date = new Date();
        let temp =  (await axios.post('/GetTodaySchedule', {
            date: date.getDay()
        })).data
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
                            <th scope="row">{r.start_end}</th>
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
