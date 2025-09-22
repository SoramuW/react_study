import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  const siteTitle = 'Reactの基礎を学ぼう';
  const currentYear = new Date().getFullYear();

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <nav>
          <h1>{siteTitle}</h1>
          <ul>
            <li><a href="https://reactjs.org">HOME</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section>
          <h2>本教材について</h2>
          <p>本教材では、Reactの基本的な文法や概念を実践的に学びます。</p>
          <p>各章で段階的に実装を進め、Reactアプリを作っていきます。</p>
          <p>本教材を通して、Reactの基本をしっかりと身につけましょう。</p>
        </section>
      </main>

      <footer>
        <p>&copy; {currentYear} {siteTitle}</p>
      </footer>
    </div>
  );
}

export default App;
