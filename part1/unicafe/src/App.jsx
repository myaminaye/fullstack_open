import { useState } from 'react'

// const Statistics = (props) => {
//   const { good, neutral, bad, all, average } = props;
// if (all === 0) {
//   return <p>No feedback given.</p>
// }
//   return (
//     <>
//      
//       <p>Good <span>{good}</span></p>
//       <p>Neutral <span>{neutral}</span></p>
//       <p>Bad <span>{bad}</span></p>

//       <p>All <span>{all}</span></p>
//       <p>Average <span>{all === 0 ? 0 : average / all}</span></p>
//       <p>
//         Positive <span>{all === 0 ? 0 : (good / all) * 100}%</span>
//       </p>
//     </>
//   )
// }

const StatisticLine = (props) => {
  const { text, value } = props;

  return (
    // <p>{text} <span>{value}</span>{text === "positive" && "%"}</p>
    <table>
      <tbody>
        <tr>
          <td width="100px">{text}</td>
          <td>{value}{text === "positive" && "%"}</td>
        </tr>
      </tbody>
    </table>
  )

}

const Statistics = (props) => {
  const { good, neutral, bad, all, average } = props;
  if (all === 0) {
    return <p>No feedback given.</p>
  }
  return (
    <div>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="neutral" value={neutral} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={all === 0 ? 0 : average / all} />
      <StatisticLine text="positive" value={all === 0 ? 0 : (good / all) * 100} />
    </div>
  )
}

const FeedbackBtn = (props) => {
  const { text, onClick } = props;

  return <button onClick={onClick}>{text}</button>
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [all, setAll] = useState(0)
  const [average, setAverage] = useState(0)

  const clickGood = () => {
    setGood(good + 1);
    setAll(all + 1);
    setAverage(average + 1);
  }

  const clickNeutral = () => {
    setNeutral(neutral + 1);
    setAll(all + 1);
  }

  const clickBad = () => {
    setBad(bad + 1);
    setAll(all + 1);
    setAverage(average - 1);
  }

  return (
    <div>
      <h1>Give Feedback</h1>

      <FeedbackBtn text="Good" onClick={clickGood} />
      <FeedbackBtn text="Neutral" onClick={clickNeutral} />
      <FeedbackBtn text="Bad" onClick={clickBad} />
      <h1>Statistics</h1>

      <Statistics good={good} neutral={neutral} bad={bad} all={all} average={average} />


    </div>
  )
}

export default App