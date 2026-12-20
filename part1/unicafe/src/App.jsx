import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const Display = ({ label, value }) => <p>{label} {value}</p>

const App = () => {
  const [opinions, setOpinions] = useState({good: 0, neutral: 0, bad: 0})

  const handleVote = (type) => () => {
    setOpinions(prev => ({
      ...prev, [type]: prev[type] + 1
    }))
  }

  const all = opinions.good + opinions.neutral + opinions.bad
  const average = (opinions.good - opinions.bad)/all
  const positive = (opinions.good/all)*100

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleVote('good')} text="good" />
      <Button onClick={handleVote('neutral')} text="neutral" />
      <Button onClick={handleVote('bad')} text="bad" />
      <h2>statistics</h2>
      <Display label="good" value={opinions.good} />
      <Display label="neutral" value={opinions.neutral} />
      <Display label="bad" value={opinions.bad} />
      <Display label="all" value={all} />
      <Display label="average" value={average} />
      <Display label="positive" value={positive + "%"} />
    </div>
  )
}

export default App
