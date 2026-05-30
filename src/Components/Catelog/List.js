import { useState } from "react";

const List = () => {
    const [items] = useState([
        "Gerbera",
        "Rose",
        "Jasmin",
        "Lily",
        "Sunflower"
    ]);
    return (
        <div>
            <h1>List</h1>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>  
    );
}
export default List;