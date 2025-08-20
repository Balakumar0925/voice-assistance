import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';

import VoiceReg from './components/voiceReg';

class App extends Component {
  render() {
    return (
      <div className="App">
        <div className="App-header">
          <h2> Voice Assistance</h2>
        </div>
        <p className="App-intro">
          To get started, edit <code>src/App.js</code> and save to reload.
        </p>
        <VoiceReg/>
      </div>
    );
  }
}

export default App;
