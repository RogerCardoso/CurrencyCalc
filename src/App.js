import React from 'react';
import './App.scss';
import Converter from './components/converter/converter.component.jsx';

const App = () => {
  return (
    <div className="App container">
      <h1 className="App-title">Currency Calculator</h1>
      <h4 className="App-subtitle">Convert the currency</h4>
      <Converter />
    </div>
  );
};

export default App;
