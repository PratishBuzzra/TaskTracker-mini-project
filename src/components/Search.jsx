import React from 'react'
import { useContext } from 'react';
import { IoSearchCircle } from "react-icons/io5";
import { TaskContext } from '../context/taskContext';
import { useState } from 'react';
import useDebounce from '../hooks/useDebounce';
import { useEffect } from 'react';

const Search = () => {
  const { setSearchTerm } = useContext(TaskContext)
  const [search, setSearch] = useState("")

  const debounceSearch = useDebounce(search, 500);

  useEffect(()=>{
    setSearchTerm(debounceSearch)
  }, [debounceSearch])
  
  return (
    <div className='w-full flex items-center flex-col px-4'>
        <div className='relative w-full max-w-xl'>

        <input type="text" value={search} onChange={(e)=> setSearch(e.target.value)} placeholder='Search Tasks...' className='border w-full py-3 rounded-full pl-4 focus:outline-none focus:ring-2'/>
         <IoSearchCircle
                    size={32}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-600"
                  />
        </div>
      
    </div>
  )
}

export default Search
