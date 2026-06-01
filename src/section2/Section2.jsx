import React from 'react'

const Section2 = ({value,setNote}) => {

    function delete_note(e,index)
    {
        
        setNote(prev => prev.filter((_, i) => i !== index));
        

        
        
    }

  return (
    <>
      <div className='p-10  flex flex-row gap-6 flex-wrap'>
       

          {value.map((item,index)=>{
            return (
                <div key={index} className="flex flex-col justify-between w-60 h-72 rounded-xl border p-4 shadow-md overflow-hidden ">

                    <div>
                             <h1 className="text-xl font-bold">{item.Title}</h1>
                            <p className="mt-3 overflow-y-auto">{item.Task}</p>
                    </div>
                    <div>
                         <button onClick={(e)=>{
                            delete_note(e,index)}} className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
                    </div>
               
                 
                </div>

                
            )
          })}
          
         
        </div>

    </>
  )
}

export default Section2


