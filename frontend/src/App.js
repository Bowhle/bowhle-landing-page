import React from 'react';
import './App.css';
import Header from './components/header/header';
import HomeIntro from './components/homepage/homeIntro';
import PortfolioCards from './components/homepage/portfolioCards';

/**
 * The main App component.
 * @returns {React.ReactElement} The JSX element to render.
 * This component renders the main hero section of the page,
 * which includes a background video, a header, a section with a heading
 * and a call-to-action button, a home intro section, and a section
 * with a list of portfolio cards.
 */
function App() {
  return (
    <div className="hero-container">
      <video autoPlay loop muted playsInline className="background-video">
        <source
          src="https://github.com/ecemgo/mini-samples-great-tricks/assets/13468728/82f375e7-244f-4c21-90ac-9abd7549ed05"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <Header />
      <section className="content">
        <h1>BREWING SOMETHING BEAUTIFUL</h1>
        <a href="#" className="button light">EXPLORE MY WORK</a>
      </section>
      <HomeIntro />
      <PortfolioCards />
    </div>
  );
}

export default App;