import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad
  const average = (good - bad) / all
  const positive = (good / all) * 100

  if (all === 0) {
    return (
      <>
        <p>no feedback given</p>
      </>
    )
  }
  return (
    <>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p>all {all}</p>
      <p>average {average}</p>
      <p>positive {positive}%</p>
    </>
  )
}

const App = () => {
  const [opinions, setOpinions] = useState({good: 0, neutral: 0, bad: 0})

  const handleVote = (type) => () => {
    setOpinions(prev => ({
      ...prev, [type]: prev[type] + 1
    }))
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleVote('good')} text="good" />
      <Button onClick={handleVote('neutral')} text="neutral" />
      <Button onClick={handleVote('bad')} text="bad" />
      <h2>statistics</h2>
      <Statistics good={opinions.good} neutral={opinions.neutral} bad={opinions.bad} />
    </div>
  )
}

export default App
