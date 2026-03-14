import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./assets/Home";
import About from "./assets/About"; //should not create file inside assets
import Navbar from './components/Navbar';
function App() {
  

  return (
    <>
     <BrowserRouter>
     <Navbar />

     <div className='container mt-4'>
      <Routes>
        <Route path="/" element={
          <Home/>
        }/>

        <Route path="/about" element={
          <>
           <About/>
          </>
        }/>

        <Route path='*' element={
          <>
            <h1>Error:Page not found-</h1>
          </>
        }/>

      </Routes>
      </div>
      
     </BrowserRouter> 
    </>

  );
}

export default App
