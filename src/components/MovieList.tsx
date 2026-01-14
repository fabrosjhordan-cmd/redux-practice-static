
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../hooks';
import { removeMovie } from '../movieSlice';

export const MovieList = () =>{
const movies = useAppSelector((state) => state.movies.movies)

const dispatch = useDispatch()

const handleRemoveMovie = (id: any) =>{
            dispatch(removeMovie(id));
    }
    

return (
<>
    <div className="text-center justify-center items-center text-2xl font-bold">Movie List</div>
    {movies.map((movie) => (
        <div className='flex flex-row my-1'>
        <h1 key={movie.id} className='text-lg text-center mx-2'>{movie.title}</h1>
        <button onClick={()=> handleRemoveMovie(movie.id)} className='border-1 border-zinc-500 p-1 rounded-sm mx-2 hover:cursor-pointer'>Remove Item</button>
        </div>
    )

)}
</>
)

    
}