import React from 'react';
import BannerImage from './components/BannerImage';
import AlbumMaker from './components/AlbumMaker';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to the Guinea Pig Project</h1>
        <BannerImage />
        <div>
          <h2>Guinea Pig Breeds</h2>
          <AlbumMaker/>
        </div>
      </header>
    </div>
  );
}

export default App;
