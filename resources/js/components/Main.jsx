import React, {useEffect, useState} from 'react';
import ReactDOM from "react-dom/client";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import NavBar from "./com/NavBar";
import Login from "./Pages/Login";
import Start from "./Pages/Start";
import Homework from "./Pages/Homework";
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {Provider, useDispatch, useSelector} from "react-redux";
import store from "./redux/store";
import {SetGroup} from "./redux/Group";
import {ChangeUserName} from "./redux/UserName";
import Schedule from "./Pages/Schedule.jsx";
import '../../css/app.css'
import UsefullLink from "./Pages/UsefullLink.jsx";
import CreateNewLink from "./Pages/CreateNewLink.jsx";
import EditNewLink from "./Pages/EditNewLink.jsx";
import HomeworkCreate from "./Pages/HomeworkCreate.jsx";
import EditHomework from "./Pages/EditHomework.jsx";
function Main(props) {
    const [isloading, setisloading] = useState(true)
    const {user_name} = useSelector((state) => state.user);
    const dispatch = useDispatch();
    useEffect(() => {
        axios.get('/HasUser').then(r => {
            console.log(user_name)
            setisloading(false)
            if (r.data !== 0) {
                dispatch(ChangeUserName(r.data.name))
                dispatch(SetGroup(r.data.group))
            }


        })
        // }

    }, [user_name])


    return (
        <div className='w-full h-full'>
            <NavBar/>

            <div className='w-full h-full '>
                {isloading?
                    <div>
                        <div className="spinner-border" role="status"></div>
                    </div> :

                <Routes>

                    {user_name !== '' &&  <Route path='/homework' element={<Homework/>}/>}
                    {user_name !== '' &&  <Route path='/schedule' element={<Schedule/>}/>}
                    {user_name !== '' &&  <Route path='/usefull' element={<UsefullLink/>}/>}
                    {user_name !== '' &&  <Route path='/createnewlink' element={<CreateNewLink/>}/>}
                    {user_name !== '' &&  <Route path='/homework/create' element={<HomeworkCreate/>}/>}
                    {user_name !== '' &&  <Route path='/usefull/edit/:id' element={<EditNewLink/>}/>}
                    {user_name !== '' &&  <Route path='/homework/edit/:id' element={<EditHomework/>}/>}
                    <Route path='/' element={<Start/>}/>
                    <Route path="/login" element={<Login/> } />

                </Routes>  }
            </div>

            {/* Render the ToastContainer */}
            <ToastContainer />
        </div>
    );
}

export default Main;

if (document.getElementById('main')) {
    const Index = ReactDOM.createRoot(document.getElementById("main"));

    Index.render(
        <BrowserRouter>
            <Provider store={store}>
                <Main/>
            </Provider>
        </BrowserRouter>
    )
}
