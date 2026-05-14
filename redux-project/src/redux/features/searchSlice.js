import { createSlice } from '@reduxjs/toolkit';
import React from 'react';


const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        // iamges:[],
        activeTab: "images",
        result: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload
        },
        setActiveTab (state, action) {
            state.activeTab = action.payload
        },
        setResult(state, action) {
            state.result = action.payload
            state.loading=false
        },
        setLoading(state, action) {
            state.loading = true
            state.error=null  
        },
        setError(state, action){
            state.error = action.payload
            state.loading=false
        },
       ClearResult(state){
            state.result=[]
       }
    }
})
export const {setQuery,setActiveTab,setResult,setLoading,setError,ClearResult}=searchSlice.actions
export  default searchSlice.reducer
