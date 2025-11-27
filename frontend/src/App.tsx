import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Landing } from './screens/landing'
import { Game } from './screens/game'

function App() {
  return (
    <div className='h-screen bg-slate-950'>

        <BrowserRouter>
          <Routes>

            <Route path = "/" element = {<Landing/>}/>
            <Route path = "/game" element = {<Game/>}/>
          </Routes>
        </BrowserRouter>

    </div>
      
  )
}

export default App
