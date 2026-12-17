import { useState } from 'react'

const Button = (props) => <button onClick={props.onClick}>{props.text}</button>
  
const StatisticLine = (props) =>  <tr><td>{props.text} </td><td>{props.value}</td></tr>

const Info = (props) => <div><h1>{props.text}</h1></div>

const Statistics = (props) => {
  
  const all = props[0] + props[1] + props[2];

  const average = (props[0] - props[2]) / all
  const positive = (props[0] / all) * 100

  if(all == 0){
    return("No feedback given")
  }else{
  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={props[0]} />
        <StatisticLine text="neutral" value={props[1]} />
        <StatisticLine text="bad" value={props[2]} />
        <StatisticLine text="all" value={all} />
        <StatisticLine text="average" value={average} />
        <StatisticLine text="positive" value={`${positive}%`} />
      </tbody>
    </table>

  )
}
}


const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  

  const SetToGood = newValue => setGood(newValue);
  const SetToNeutral = newValue => setNeutral(newValue);
  const SetToBad = newValue => setBad(newValue);


  return (
   <>
    <div>
      <h1>
        give feedback
      </h1>
    </div>
    <div>
        <Button text="good" onClick={() => SetToGood(good + 1)}/>
        <Button text="neutral" onClick={() => SetToNeutral(neutral + 1)}/>
        <Button text="bad" onClick={() => SetToBad(bad + 1)}/>
    </div>

     <Info text="statistics"/>
    <Statistics {...[good, neutral, bad]} /> 
 
    
    </>
  )
}

export default App