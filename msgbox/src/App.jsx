import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'
import Inputmsg from './component/Inputmsg';
import Outputmsg from './component/Outputmsg';

function App() {
  const [textMsg, setTextMsg] = useState(null);
     function displayInput(event){
       setTextMsg(event.target.value);

     }
  return (
    <>
      <Inputmsg textMsg={textMsg} setTextMsg={displayInput}/>
      <Outputmsg textMsg={textMsg}/>
    </>
  )
}

export default App
