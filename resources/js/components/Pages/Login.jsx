import React, {useState} from 'react';
import {ChangeUserName} from "../redux/UserName.js";
import {SetGroup} from "../redux/Group.js";
import {useDispatch} from "react-redux";
import {redirect, useNavigate} from "react-router-dom";

function Login(props) {
    const [email,SetEmail] = useState('')
    const [pass,SetPass] = useState('')
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error,SetError] = useState(false)


    async function LoginAccount() {
        try {
            const a = await axios.post('/login', {
                'email': email,
                'password': pass,
            })

            await axios.get('/HasUser').then(r => {
                dispatch(ChangeUserName(r.data.name))
                dispatch(SetGroup(r.data.group))
                navigate('/');
            })


        }
        catch (e){
            SetError(true)
        }

    }

    return (
        <div className={'w-100 vh-90 d-flex align-items-center justify-content-center'}>
            <form className={'w-50'}>
                <h1 className={'text-xl fw-bold text-primary-emphasis text-center'}>Вход</h1>

                {error && <div className="alert alert-danger" role="alert">
                    Неправильная почта или пароль
                </div>
                }
                <div className="form-outline mb-4">
                    <input type="email" id="form2Example1" value={email} onChange={(event)=>{SetEmail(event.target.value)}} className="form-control"/>
                    <label className="form-label" htmlFor="form2Example1">Почта</label>
                </div>

                <div className="form-outline mb-4">
                    <input type="password" id="form2Example2" value={pass} onChange={(event)=>{SetPass(event.target.value)}} className="form-control"/>
                    <label className="form-label" htmlFor="form2Example2">Пароль</label>
                </div>


                <div className={'d-flex justify-content-center '}>
                    <button type="button" onClick={()=>{LoginAccount()}} className="btn btn-primary btn-block w-50 mb-4">Войти</button>

                </div>



            </form>
        </div>

    );
}

export default Login;
