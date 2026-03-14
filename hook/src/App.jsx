import React , { useEffect,useRef,useState} from 'react';
//useEffect
function App(){
 const [search,setSearch] = useState('');
 const inputRef = useRef();

 useEffect(()=>{
  //console.log("hello")
  inputRef.current =search
 },[search])

 const handleClick =()=>{
  console.log(inputRef.current)
 };

 return(
  <>
    <input type="text"
    ref={inputRef}
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
    />
    <button onClick={handleClick}>Click here</button>
    <div>{search}</div>
    <br/>
    <div>{inputRef.current}</div>
  </>
 );}
 export default App;