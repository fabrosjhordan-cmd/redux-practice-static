import { useState } from "react"
import { addMovie } from "../movieSlice";
import { useDispatch } from "react-redux";

export const MovieInput = () =>{
    const [newMovie, setNewMovie] = useState('');
    const dispatch = useDispatch();
    const handleAddMovie = () =>{
        if(newMovie){
            dispatch(addMovie(newMovie));
        }
        setNewMovie('');
    }
    return(
        <div className="">
            <input onChange={(e)=> setNewMovie(e.target.value)} className="border-1 border-zinc-500 mx-2" value={newMovie}/>
            <button onClick={handleAddMovie} className="border-1 border-zinc-500 p-1 mx-2 rounded-sm hover:cursor-pointer">Add Movie</button>
        </div>
    )
}