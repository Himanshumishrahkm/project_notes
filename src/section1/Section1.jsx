import  { useState } from 'react'


const Section1 = ({value}) => {
    const [Title, setTitle] = useState('');
    const [task, settask] = useState('');

    

    const form_submit = (e)=>{
       
        e.preventDefault();

       const todo = {
            Title : Title,
            Task : task
       };

       

        value(prev => [...prev, todo]);
        
        
        setTitle('');
        settask('');
    }

    
   
    

  return (
    <>

       <div className='p-20 flex  h-3 h-full w-1/2  justify-center'>
        <form className='flex flex-col gap-3.5 h-full ' onSubmit={form_submit}>
            <input value={Title} onChange={(e)=>{setTitle(e.target.value);}} className=' h-20 w-100 text-2xl text-black border-2 border-black' placeholder='Enter The Title' type="text" />
            <textarea value={task} onChange={(e)=>{settask(e.target.value);}} className='border-2 border-black text-black h-20 w-100' placeholder='Enter the task' ></textarea>
            <button  className='border-2 h-20 w-100 active:bg-red-400' >Submit</button>
        </form>

        
      </div>
    </>
  )
}

export default Section1
