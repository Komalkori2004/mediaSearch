
import {configureStore} from '@reduxjs/toolkit';
import SearchReducer from "../redux/features/searchSlice"
 const Store=configureStore({
    reducer:{
        search:SearchReducer
        
    }
})

export default Store