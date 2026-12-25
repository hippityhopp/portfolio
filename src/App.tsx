import './App.css'

function App() {

  return (
    <>
     
  
      <h1>Hope Horvath</h1>
      <p>I am a software engineer with a focus on the front end part of app development.</p>
      <p>I am located in Austin, Texas.</p>

      <button onClick={() => window.open('https://www.linkedin.com/in/hope-horvath-50958b164/', '_blank', 'noopener,noreferrer')}>
      LinkedIn
      </button>
      
      <button onClick={() => window.open('https://github.com/hopehorvath', '_blank', 'noopener,noreferrer')}>
      GitHub
      </button>
                
    </>
  )
}

export default App
