import React from 'react';
import {useSelector} from "react-redux";
import ScheduleNow from "../com/ScheduleNow.jsx";

function Start(props) {
    const {user_name} = useSelector((state) => state.user);

    return (
        <div className={'p-4'}>
            {user_name === '' ?
                <div >
                    <h1 className={'pt-lg-2 text-center'}>Войдите на сайт, чтобы пользоваться всеми функциями</h1>
                </div> :
                <div>
                    <h1>Здравствуйте, {user_name}</h1>
                    <ScheduleNow/>
                    <h1>Домашняя работа</h1>
                </div>}

        </div>
    );
}

export default Start;
