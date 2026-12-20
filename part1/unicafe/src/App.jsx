import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td>{text}</td><td>{value}</td>
    </tr>
  )
}
const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (all === 0) {
    return <p>no feedback given</p>
  }

  const average = (good - bad) / all
  const positive = (good / all) * 100

  return (
    <table>
      <tbody>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={average} />
      <StatisticLine text="positive" value={positive + " %"} />
      </tbody>
    </table>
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
    <>
      <h1>give feedback</h1>
      <Button onClick={handleVote("good")} text="good" />
      <Button onClick={handleVote("neutral")} text="neutral" />
      <Button onClick={handleVote("bad")} text="bad" />
      <h2>statistics</h2>
      <Statistics good={opinions.good} neutral={opinions.neutral} bad={opinions.bad} />
    </>
  )
}

export default App
