import React from 'react'
import ProfileCard from './ProfileCard';

const users = [
    {name:"Swetha",location:"Coimbatore",hobby:"Reading"},
    {name:"Raja",location:"Chennai",hobby:"Dancing"}
];

function App(){
    return(
        <div>
            {users.map((props,index)=>(
                <ProfileCard key={index} {...props}/>
            ))}
        </div>
    );
}



export default App
