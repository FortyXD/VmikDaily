import React from 'react';
import {CloudinaryImage} from "@cloudinary/url-gen";
import {fill} from "@cloudinary/url-gen/actions/resize";
import {AdvancedImage} from "@cloudinary/react";

function ImageSaw(props) {
    const myImage = new CloudinaryImage(props.Photolink, {cloudName: 'andremoiseykin'}).resize(fill().width(window.screen.width - 50));

    return (
            <AdvancedImage cldImg={myImage} />
    );
}

export default ImageSaw;
