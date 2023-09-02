import React, { Component } from "react";
import {set} from "@cloudinary/url-gen/actions/variable";

class CloudinaryUploadWidget extends Component {
    constructor(props) {
        super(props);

        this.state = {
            setdata: props.setlink,
            setmain:props.setmain
        };
    }
    componentDidMount() {

        const cloudName = "andremoiseykin"; // replace with your own cloud name
        const uploadPreset = "n3prrcwf"; // replace with your own upload preset

        // Remove the comments from the code below to add
        // additional functionality.
        // Note that these are only a few examples, to see
        // the full list of possible parameters that you
        // can add see:
        //   https://cloudinary.com/documentation/upload_widget_reference


        // document.getElementById("upload_widget").addEventListener(
        //     "click",
        //     function () {
        //         myWidget.open();
        //     },
        //     false
        // );
    }

    render() {
        return (
            <button id="upload_widget" onClick={()=>{
                const cloudName = "andremoiseykin"; // replace with your own cloud name
                const uploadPreset = "n3prrcwf"; // replace with your own upload preset
                var myWidget = window.cloudinary.createUploadWidget(
                    {
                        cloudName: cloudName,
                        uploadPreset: uploadPreset,
                        theme: "purple", //change to a purple theme
                    },
                    (error, result) => {
                        if (!error && result && result.event === "success") {
                            this.state.setdata(result.info.path)
                            // console.log(result.info.path)
                            //  axios.post('/Updatephoho',{
                            //      link:result.info.path
                            //  })
                            this.state.setmain(result.info.path)
                        }
                    }
                );
                myWidget.open();
            }} style={{width: 280 + 'px'}} className="px-5 py-2 rounded m-3">
                Загрузить данные
            </button>
        );
    }
}

export default CloudinaryUploadWidget;
