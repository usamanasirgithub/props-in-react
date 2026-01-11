import React, { useState } from 'react'
import AnimalShow from './AnimalShow'
// import alexa from './assets/images/alexa.png'
// import cortana from './assets/images/cortana.png'
// import siri from './assets/images/siri.png'



function getRandomAnimal(){
  const animals = ['cat', 'cow', 'horse', 'gator', 'rabit'];
  return animals[Math.floor(Math.random() * animals.length)]
}
console.log(getRandomAnimal());


function App() {
  const [animals, setAnimals] = useState([]);
  const handleClick =() => {
   setAnimals([...animals,getRandomAnimal()]);
  }; 

const renderAnimal = animals.map((animal, index)=>{
  return <AnimalShow  type={animal} key={index} />
})

  return(
 <div>
    <button onClick={handleClick}>add animal</button>
    <div>{renderAnimal}</div>
  </div>
  
  )
 
}
export default App