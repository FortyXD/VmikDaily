import React from 'react';
import {Link} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {RemoveUserName} from "../redux/UserName.js";
import {RemoveGroup} from "../redux/Group.js";

function NavBar(props) {

    const { user_name } = useSelector((state) => state.user);

    const dispatch = useDispatch();

    function Logout() {
        axios.post('/logout').then(() => {
            dispatch(RemoveUserName())
            dispatch(RemoveGroup())

        })}

    return (
        <nav className="navbar navbar-expand-md navbar-light bg-white shadow-sm">
            <div className="container">
                <Link className="navbar-brand"  to={'/'} >
                   Дневник ВМК
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                        aria-expanded="false" aria-label="{{ __('Toggle navigation') }}">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto">

                    </ul>

                    <ul className="navbar-nav ms-auto">
                        {user_name ===''?
                            <li className="nav-item">
                                <Link to={'/login'} className="nav-link" >Войти</Link>
                            </li>:
                            <>
                                <li className="nav-item dropdown">
                                    <div className="nav-link ">
                                        <Link to={'/schedule'}  className="dropdown-item">
                                            Расписание
                                        </Link>


                                    </div>
                                </li>
                                <li className="nav-item dropdown">
                                    <div className="nav-link ">
                                        <Link to={'/homework'} className="dropdown-item">
                                           Домашняя работа
                                        </Link>


                                    </div>
                                </li>
                                <li className="nav-item dropdown">
                                    <div className="nav-link ">
                                        <Link to={'/usefull'} className="dropdown-item">
                                            Полезные сслыки
                                        </Link>


                                    </div>
                                </li>

                                <li className="nav-item dropdown">
                                    <div className="nav-link ">
                                        <button onClick={()=>{Logout()}}  className=" btn btn-danger w-100">
                                           Выйти
                                        </button>


                                    </div>
                                </li>
                            </>

                        }



                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default NavBar;
