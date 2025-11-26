import './App.css'
import UseCallbackPage from './pages/UseCallback'
import UseMemoPage from './pages/UseMemo'
import UseRefPage from './pages/UseRef'
import UseStatePage from './pages/useState'
import Timaverkefni21 from './pages/Timaverkefni21'

 
 
 
function HomePage() {
  return(
    <div>
      Þetta er homepage
 
     <div>
      <h1>UseStatePage</h1>
      <UseStatePage/>
     </div>
     <div>
      <h1>UseRefPage</h1>
      <UseRefPage/>
     </div>
     <div>
      <h1>UseCallbackPage</h1>
      <UseCallbackPage/>
     </div>
     <div>
      <h1>UseMemoPage</h1>
      <UseMemoPage/>
     </div>
    <div>
    <h1>Timaverkefni</h1>
    <Timaverkefni21/>
    </div>
    </div>
  )
}
 
function App() {
return (
 <HomePage/>
)
}
 
export default App
