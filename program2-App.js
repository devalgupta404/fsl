import React, { useState } from 'react';

function App() {

  const [votes, setVotes] = useState({
    option1: 0,
    option2: 0,
    option3: 0
  });

  const handleVote = (option) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [option]: prevVotes[option] + 1
    }));
  };

  return (
    <div>
      <h1>Voting Application</h1>

      <button onClick={() => handleVote('option1')}>
        BJP
      </button>
      {votes.option1}

      <br /><br />

      <button onClick={() => handleVote('option2')}>
        Congress
      </button>
      {votes.option2}

      <br /><br />

      <button onClick={() => handleVote('option3')}>
        JDS
      </button>
      {votes.option3}
    </div>
  );
}

export default App;

/*
========== HOW TO RUN (Program 2 - Voting App / React) ==========
1) Create a react app (first time only):
     npx create-react-app voting-app
2) Go inside:
     cd voting-app
3) Replace src/App.js with this file's code.
4) Start:
     npm start
5) Opens at http://localhost:3000
================================================================
*/
