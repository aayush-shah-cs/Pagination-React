
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [User, setUser] = useState([]);
  const [index, setIndex] = useState(1);

  const Getdata = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=24`);
    setUser(response.data);
    console.log(response.data);
  }

  useEffect(function(){
    Getdata()
  },[index]);

  let printUserData = 'no user found';

  if(User.length > 0){
    printUserData = User.map(function(elem,idx){

      return (
          <div className='h-45 w-50'>
            <a href={elem.url} target='_blank'>
            <img className='h-full object-cover rounded-xl' src={elem.download_url} alt="" />
            <div>{elem.author}</div>
            </a>
          </div>
    )
    
    })
  }

  return (
    <div className='h-screen bg-black text-white gap-10 '>

      <div className='flex flex-wrap gap-6 justify-items-center mb-30 p-8'>
        {printUserData}
      </div>

      <div className='flex gap-20 justify-center items-center'>
        <button 
        className='h-10 w-20 rounded-xl font-bold active:scale-95 bg-amber-600 text-amber-50 flex align-baseline justify-center items-center p-5 '
          onClick={()=>{
            if(index > 1){
              setIndex(index-1);
            }
          }}
        >Prev</button>
        <h4>Page {index}</h4>
        <button 
        className='h-10 w-20 rounded-xl font-bold active:scale-95 bg-amber-600 text-amber-50 flex align-baseline justify-center items-center p-5 '
          onClick={()=>{
            setIndex(index+1);
          }}
        >next</button>
      </div>

    </div>
  )
}

export default App
