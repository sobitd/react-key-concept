import './index.css'
import MyImage from './assets/Image.png';

function App() {

  return (
    <div>
      <header>
        <img src={MyImage}/>
        <h1>Daniel Sobit</h1>
        <p>Web Developer, Software Engineer</p>
      </header>
      <main>
        <p>Right now, I am 35 years old and I live in Munich.</p>
        <p>My full name is Maximillan Schwarzmuller and I am a 
          web developer as well as top-rated, bestselling 
          online course instructor.
        </p>
      </main>
    </div>
  )
}

export default App
