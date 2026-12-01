import SingleCard from './components/SingleCard'
import { useState, useEffect, useRef } from 'react'
import './App.css'

const cardImages = [
  { "src": "/img/bag.png", matched: false },
  { "src": "/img/chest.png", matched: false },
  { "src": "/img/coins.png", matched: false },
  { "src": "/img/key.png", matched: false },
  { "src": "/img/gold.png", matched: false },
  { "src": "/img/stars.png", matched: false }
]

function App() {
  const [cards, setCards] = useState([])
  const [turns, setTurns] = useState(0)
  const [choiceOne, setChoiceOne ] = useState(null)
  const [choiceTwo, setChoiceTwo ] = useState(null)
  const [disabled, setDisabled] = useState(false)
  const lockBoard = useRef(false)

  //shuffle cards
  const shuffleCards = () => {
    lockBoard.current = false
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }))
    
    setChoiceOne(null)
    setChoiceTwo(null)
    setCards(shuffledCards)
    setTurns(0)
    lockBoard.current = false
  }

  //handle a choice
  const handleChoice = (card) => {
    if (lockBoard.current ||disabled) return
    if (card === choiceOne) return
    if(choiceOne){
      setChoiceTwo(card)
      setDisabled(true)
    } else {
      setChoiceOne(card)
    }
  }

  //compare selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo ) {
      setDisabled(true)
      if(choiceOne.src === choiceTwo.src){
        setCards(prevCards => {
          return prevCards.map(card =>{
            if (card.src === choiceOne.src) {
              return {...card, matched: true}
            } else {
              return card
            }
          })
        })
        resetTurn()
      } else { 
        setTimeout(() => resetTurn(), 1000)
      }
    }
  }, [choiceOne, choiceTwo])

  console.log(cards)

  //reset choices and increase turn
  const resetTurn = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setTurns(prevTurns => prevTurns + 1)
    setDisabled(false)
    lockBoard.current = false
  }

  //start a new game automatically
  useEffect(() => {
    shuffleCards()
  }, [])

  return (
    <div className="App">
      <h1>Treasure Match</h1>
      <button onClick={shuffleCards}>New Game</button>
      <div className="card-grid">
        {cards.map(card => (
          <SingleCard key={card.id} card={card} handleChoice={handleChoice} 
          flipped={card === choiceOne || card === choiceTwo || card.matched}
          disabled={disabled}
          />
        ))}
      </div>
      <p>Turns: {turns}</p>
    </div>

  )
}

export default App