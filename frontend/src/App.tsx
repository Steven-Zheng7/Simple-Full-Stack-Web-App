import { useState, useEffect } from 'react'
import './App.css'
import { Img } from './Img';

function App() {
  const [message, setMessage] = useState("default");
  const [trigger, setTrigger] = useState(false);
  const [route, setRoute] = useState("hello");
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/" + route)
    .then((res) => res.text())
    .then((data) => setMessage(data));
  }, [trigger, route]);

  useEffect(() => {
    fetch("http://localhost:8080/api/" + imgSrc)
    .then((res) => res.text())
    .then((data) => setImgSrc(data))
  },[imgSrc])

  const handleBack = (x: string) => {
    setRoute(x);
    setTrigger(!trigger);
    setImgSrc("img")
  }

  return (
    <div> 
      <h1>Here is the message:</h1>
      <Img x={imgSrc}/>
      <p>{message}</p>
      <button onClick={() => handleBack("test1")}>Click Here</button>
    </div>

  )
}

export default App
