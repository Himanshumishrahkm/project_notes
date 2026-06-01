import { useState } from 'react'
import Section1 from './section1/Section1.jsx'
import Section2 from './section2/Section2.jsx'

const App = () => {
  const [note, setNote] = useState([]);
  return (
    <div className='p-3 flex lg:flex-row flex-col gap-4 items-center' >
      <Section1 value={setNote}/>

      <Section2 value={note} setNote = {setNote}/>
    </div>
  )
}

export default App
