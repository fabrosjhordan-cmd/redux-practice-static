import './App.css'
import { MovieInput } from './components/MovieInput'
import { MovieList } from './components/MovieList'

function App() {

  return (
    <div className='flex flex-col w-full h-screen items-center justify-center'>
      <MovieInput />
      <MovieList />
    </div>
  )
}

export default App
