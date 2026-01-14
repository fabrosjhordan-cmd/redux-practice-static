import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Movie = {
    id: number,
    title: string
}

type MovieState = {
    movies: Movie[]
}

const initialState: MovieState  = {
    movies: 
    [
        {id: 1, title: 'hell yeah'}, 
        {id: 2, title: 'Hell nah'}
    ]
}

 const movieSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        addMovie: (state, action: PayloadAction<string>) =>{
            const newId =  state.movies.length ? state.movies[state.movies.length-1].id + 1 : 1;
            const newMovie = {id: newId, title: action.payload}
            state.movies.push(newMovie)
        },
        removeMovie: (state, action: PayloadAction<number>) =>{
            state.movies = state.movies.filter((movie) => movie.id !== action.payload)
        }
    }
 })


 export const {addMovie, removeMovie} = movieSlice.actions;
 export default movieSlice.reducer;