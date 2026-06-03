import React from 'react';
import myImage from './path/to/image.jpg'; // استبدل بالمسار الصحيح للصورة

const img1 = () => {
    return (
        <div>
            <img src={img1} alt="وصف الصورة" />
        </div>
    );
};

export default img1;



import React from 'react';

const img2 = () => {
    return (
        <div>
                        <img 
                src={myImage} 
                alt="وصف الصورة" 
                width="300" 
                height="200" 
                className="rounded shadow-lg"
            />

        </div>
    );
};

export default img2;


import React from 'react';
import myImage from './path/to/image.jpg';

const img3 = () => {
    return (
        <div>
            <img 
                src={myImage} 
                alt="وصف الصورة" 
                width="300" 
                height="200" 
                className="rounded shadow-lg"
            />
        </div>
    );
};

export default img3;


