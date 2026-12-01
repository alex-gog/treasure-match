import { useState, useEffect, useRef } from 'react'
import './App.css'
import SingleCard from './components/SingleCard'
import { Card, CardImage } from './types/game'

const cardImages: CardImage[] = [
  { src: '/img/bag.png' },
  { src: '/img/chest.png' },
  { src: '/img/coins.png' },
  { src: '/img/gold.png' },
  { src: '/img/key.png' },
  { src: '/img/stars.png' }
]

function App() {
  const [cards, setCards] = useState<Card[]>([])
  const [turns, setTurns] = useState(0)
  const [choiceOne, setChoiceOne] = useState<Card | null>(null)
  const [choiceTwo, setChoiceTwo] = useState<Card | null>(null)
  const [disabled, setDisabled] = useState(false)

  const lockBoard = useRef<boolean>(false)

  const shuffleCards = () => {
    const shuffledCards: Card[] = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random(), matched: false }))

    setChoiceOne(null)
    setChoiceTwo(null)
    setCards(shuffledCards)
    setTurns(0)
    setDisabled(false)
    lockBoard.current = false
  }

  const handleChoice = (card: Card) => {
    if (lockBoard.current || disabled) return
    if (card === choiceOne) return

    if (choiceOne) {
      lockBoard.current = true
      setChoiceTwo(card)
    } else {
      setChoiceOne(card)
    }
  }

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true)

      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === choiceOne.src) {
              return { ...card, matched: true }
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

  const resetTurn = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setTurns(prevTurns => prevTurns + 1)
    setDisabled(false)
    lockBoard.current = false
  }

  useEffect(() => {
    shuffleCards()
  }, [])

  return (
    <div className="App">
      <h1>Treasure Match</h1>
      <button onClick={shuffleCards}>New Game</button>

      <div className="card-grid">
        {cards.map(card => (
          <SingleCard
            key={card.id}
            card={card}
            handleChoice={handleChoice}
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