import React from 'react';
import Counter from './Counter';


const Details = ({ title, price, likes , imageSrc}) => {
    return (
        <div>  
             <h1>Details</h1>
             <img src={imageSrc} alt="Avatar" style={{width:"100px"}}>
             </img>
             <label for="fname">Title: {title} </label>
             <p>Price: {price}</p>
             <Counter />
             <p>Likes: {likes}</p>
        </div>
    );
}
export default Details;