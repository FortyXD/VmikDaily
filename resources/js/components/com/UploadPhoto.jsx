import React, {useState} from 'react';
import {AdvancedImage} from "@cloudinary/react";
import CloudinaryUploadWidget from "./CloudinaryUploadWidget";
import {fill} from "@cloudinary/url-gen/actions/resize";

import {CloudinaryImage} from '@cloudinary/url-gen';

function UploadPhoto(props) {
    const [PhotoLink,SetPhotoLink] = useState(null);
    const myImage = new CloudinaryImage(PhotoLink, {cloudName: 'andremoiseykin'}).resize(fill().width(window.screen.width - 50));

    return (
        <div>
            <AdvancedImage cldImg={myImage} />
            <div>
                <CloudinaryUploadWidget setmain={props.SetLink} setlink={SetPhotoLink}/>
            </div>


        </div>
    );
}

export default UploadPhoto;
