import { useState } from 'react'

const Button = (props) => <button onClick={props.onclick}>{props.text}</button> 

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
  
  const[TheMostVotes, setTheMostVotes] = useState(0);

  const[highestIndex, setHighestIndex] = useState(0);

  const [selected, setSelected] = useState(0)

  const [votes, setVotes] = useState(Array(8).fill(0))

  const SetTheMostVotes = (props) => {
    if(props.value > TheMostVotes){
        setTheMostVotes(props.value)
        setHighestIndex(props.index)
    }
  }
 
  const SetSelected = () => setSelected(Math.floor(Math.random() * anecdotes.length));
  
  const giveVote = () => {
  const copy = [ ...votes ]
  copy[selected] += 1
  setVotes(copy)

  SetTheMostVotes({value: copy[selected], index: selected})   
  
 
  }

  return (
    <>
    <div><h1>Anecdote of the day</h1></div>
    <div>
      {anecdotes[selected]}
    </div>
    <div>
      has {votes[selected]} votes
    </div>
    <Button text="vote" onclick={() => giveVote(selected)}/>
    <Button text="next anecdote" onclick={() => SetSelected()}/>

    <div><h1>Anecdote with most votes</h1></div>
    <div>{anecdotes[highestIndex]}</div>
    <div>has {TheMostVotes} votes</div>

    </>
  )
}

export default App