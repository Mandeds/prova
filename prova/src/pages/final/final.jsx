import { useState } from 'react'
import "./final.scss";
import { Link } from 'react-router-dom';

function Final (){

    const [count, setCount] = useState(0)


    return(
        <>
        <h1>Contando</h1>
            
            <button onClick={() => setCount(count + 1)}>
                + 
            </button>
                <p>{count}</p>
            <button onClick={() => setCount(count - 1)}>
                - 
            </button>
            <Link to={Final}>Clica ai Clicaaa</Link>
            
        </>
    )

}

export default  Final;