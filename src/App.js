import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './data/passChar';

function App() {
    let password = "wscubeteach";
    // let n = password.charAt(Math.floor(Math.random()*password.length))
    let [uppercase, setUppercase]=useState(false);
    let [lowercase, setLowercase]=useState(false);
    let [number, setNumber]=useState(false);
    let [symbols, setSymbols]=useState(false);
    let [passlength, setPasswordLength]=useState(10);
    let [fPass, setPass]=useState('');

    let createPassword = ()=> {
        let finalPassword= '';
        let charactorSet=''
       if(uppercase || lowercase || number || symbols) {
         if(uppercase) charactorSet+=UC;
         if(lowercase) charactorSet+=LC;
         if(number) charactorSet+=NC;
         if(symbols) charactorSet+=SC;
         for(let i=0; i<passlength; i++) {
           finalPassword+=charactorSet.charAt( Math.floor(Math.random()*charactorSet.length))
         }
        setPass(finalPassword);
      }
         else{
          alert("Please one checkbox");
        }
      }

      let copyPass=()=> {
         navigator.clipboard.writeText(fPass)
      }

  return (
    <div className="App">
      <>
       <div className='passwordBox'>
        <h2>Password Generator</h2>
        <div className='passwordBoxin'>
          <input type='text' value={fPass} readOnly/> <button onClick={copyPass}>Copy</button>
        </div>

        <div className='passLength'>
          <label>Password Length</label>
          <input type='number' max={20} min={10} value={passlength} onChange={(event)=> setPasswordLength(event.target.value)}/>
        </div>

         <div className='passLength'>
          <label>Inculde Uppercase letters</label>
          <input type='checkbox' checked={uppercase} onChange={()=>setUppercase(!uppercase)}/>
        </div>

         <div className='passLength'>
          <label>Inculde Lowercase letters</label>
          <input type='checkbox' checked={lowercase} onChange={()=>setLowercase(!lowercase)}/>
        </div>

        <div className='passLength'>
          <label>Inculde numbers</label>
          <input type='checkbox' checked={number} onChange={()=>setNumber(!number)}/>
        </div>

         <div className='passLength'>
          <label>Inculde symbols</label>
          <input type='checkbox' checked={symbols} onChange={()=>setSymbols(!symbols)}/>
        </div>

        <button className='btn' onClick={createPassword}>Generate Password</button>
       </div>
      </>
    </div>
  );
}

export default App;
