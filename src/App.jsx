import { languages } from "./languages"
import { useState } from "react"
import clsx from "clsx"
import { getFarewellText } from "./utils"
import { getRandomWord } from "./utils"
import Confetti from "react-confetti"

export default function App(){
  const [randomWord, setRandomWord] = useState(() => getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState([])

  const wrongGuessCount = guessedLetters.filter(letter => !randomWord.split("").includes(letter)).length
  const isGameWon = randomWord.split("").every(letter => guessedLetters.includes(letter))
  const isGameLost = wrongGuessCount >= languages.length - 1
  const isGameOver = isGameWon || isGameLost

  const lastGuess = guessedLetters[guessedLetters.length -1]
  const isLastGuessWrong = lastGuess && !randomWord.split("").includes(lastGuess)
  const farewell = !isGameLost && isLastGuessWrong
  

  const alphabet = "abcdefghijklmnopqrstuvwxyz"


  const languageElements = languages.map((language,index) =>{
    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    }
    const lost = index < wrongGuessCount
    
    return <span className={lost ? "lost" : "" } style={styles} key={language.name}>{language.name}</span>
  })

  const randomWordElements = randomWord.split("").map((letter, index) => {
      const isGuessed = guessedLetters.includes(letter)
      const shouldReveilLetter = isGameLost || isGuessed 
      const missedLetters = isGameOver && !guessedLetters.includes(letter) 
    return <span className={missedLetters ? "missed" : ""} key={index}>{ shouldReveilLetter && letter.toUpperCase()}</span>
  })


  const keyboardElements = alphabet.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isRight = isGuessed && randomWord.split("").includes(letter)
    const isWrong = isGuessed && !randomWord.split("").includes(letter)
    const className = clsx({
      right: isRight,
      wrong: isWrong
    })

    return <button 
    className={className}
    key={letter}
    onClick={()=>guessLetter(letter) }
    disabled={isGameOver}

    >
      {letter.toUpperCase()}
    </button>
  })

  function guessLetter(letter){
    setGuessedLetters(prevGuessedLetters => prevGuessedLetters.includes(letter) ? prevGuessedLetters : [...prevGuessedLetters, letter])
  }
  

  const gameStatatusClass = clsx("game-status",
    {
      lost: isGameLost,
      won: isGameWon,
      farewell: farewell
    
    } 
  )
function sayFarewell (){
  if(isLastGuessWrong){
    return getFarewellText(languages[wrongGuessCount - 1].name)
  }else {return ""}
}
function resetGame(){
  setGuessedLetters([])
  setRandomWord(getRandomWord())
}
  

  return (
    <main>
      {isGameWon && <Confetti />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word within 8 attempts to keep the programming world safe from assembly</p>
      </header>
      <section className={gameStatatusClass}>
        {
          isGameOver ? (
              isGameWon ? (
          <>
            <h2>You Win!</h2>
            <p>Well done! 🎉</p>
          </>
          ):(
          <>
            <h2>You lose!</h2>
            <p>Better start learning Assembly! 😔</p>
          </>
          )
          ):(sayFarewell())
        }
        
        
      </section>
      <section className="languages">
          {languageElements}
      </section>
      <section className="word">
          {randomWordElements}
      </section>
      <section className="keyboard">
          {keyboardElements}
      </section>
      {isGameOver && <button className="newgame-btn" onClick={resetGame}>New Game</button>}
    </main>
  )
}