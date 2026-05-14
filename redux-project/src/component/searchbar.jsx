import React, { useState } from 'react'
// import {useDispatch} from 
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';


const Searchbar = () => {

    const [text, setText] = useState("")
    const dispatch = useDispatch()

    const handelSubmit = (e) => {
        e.preventDefault()

        // console.log(text)
        dispatch(setQuery(text))
        setText("")
    }



    return (
        <>
            <div className='search'>
                <form onSubmit={(e) => { handelSubmit(e) }} >


                    <input
                        type="text"
                        placeholder='Search anything....'
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value)
                        }}
                        required
                    />

                    <button>Search</button>

                </form>



            </div>

        </>
    )
}

export default Searchbar
