    import React from 'react'
    import { useDispatch, useSelector } from 'react-redux'
    import { setActiveTab } from '../redux/features/searchSlice'


    const Tab = () => {

        const Tabs = ["images", "videos"]
        const activeTab=useSelector((state)=>state.search.activeTab)

        const disptach = useDispatch()
        return (
            <>


                <div className="tab">

                    {Tabs.map((item, index) => {
                        return (
                            <button 
                            key={index}
                            className={activeTab===item?"active":""}
                            onClick={()=>{
                                disptach( setActiveTab(item))
                            }}
                            >
                                {item}
                                </button>
                        )
                    })}


                </div>



            </>
        )


    }
    export default Tab