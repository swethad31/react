import React, {useEffect,useMemo,useState} from 'react';

const Memo = () =>{
    const[number,setNumber] = useState(0);
    const[dark,Setdark] =useState(false);

    const doubleNumber = useMemo(()=>{
        return slowFunction(number)},[number])

        const theme= {
            backgroundColor : dark ? 'black' :'white',
            color : dark ? 'white' : 'black',
            padding : '20px',
            margin : '20px'
        }

        return(
            <div>
                <input
                  type='number'
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                />
                <button onClick={()=>{Setdark((curr)=>!curr)}}>Toggle theme</button>
                <div style={theme}>{doubleNumber}</div>
            </div>
        )
}
export default Memo;

function slowFunction(num){
    console.log("calling slow func")
    for(let i=0;i<1000000;i++){}
    return num*2;
}