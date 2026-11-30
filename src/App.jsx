import SingleCard from './components/SingleCard'
import { useState, useEffect } from 'react'
import './App.css'

const cardImages = [
  { "src": "/img/bag.png" },
  { "src": "/img/chest.png" },
  { "src": "/img/coins.png" },
  { "src": "/img/key.png" },
  { "src": "/img/gold.png" },
  { "src": "/img/stars.png" }
]

function App() {
  const [cards, setCards] = useState([])
  const [turns, setTurns] = useState(0)
  const [choiceOne, setChoiceOne ] = useState(null)
  const [choiceTwo, setChoiceTwo ] = useState(null)

  //shuffle cards
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }))
    
    setCards(shuffledCards)
    setTurns(0)
  }

  //handle a choice
  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card)
  }

  //compare selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo ) {
      if(choiceOne.src === choiceTwo.src){
        console.log("They are the same")
      } else console.log("They are not the same")
      resetTurn()
    }
  }, [choiceOne, choiceTwo])

  //reset choices and increase turn
  const resetTurn = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setTurns(prevTurns => prevTurns + 1)
  }

  return (
    <div className="App">
      <h1>Treasure Match</h1>
      <button onClick={shuffleCards}>New Game</button>
      <div className="card-grid">
        {cards.map(card => (
          <SingleCard key={card.id} card={card} handleChoice={handleChoice}/>
        ))}
      </div>
    </div>

  )
}

export default App