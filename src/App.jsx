
import Navbar from './pages/Navbar'
import Intro from './pages/Intro'
import About from './pages/About'
import Project from './pages/Project'
import Contact from './pages/Contact'
import Footer from './pages/Footer'

function App() {
  return (
    <div className="App">
      <Navbar />

      <main className="mainContent">
        <Intro />
        <About />
        <Project />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
