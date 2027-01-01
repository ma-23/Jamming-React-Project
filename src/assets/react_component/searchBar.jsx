import { useState } from "react"





function SearchBar(){
const [searchTerm,setSearchTerm] = useState("");

const handleSearchChange = (event)=>{
   
    setSearchTerm(event.target.value)
}


    return (
        <section>
            <form>
        
                <input name = "search_term" id = "search_term" type = "text" value={searchTerm} onChange={handleSearchChange}/>
                <button className="btn btn-outline-secondary" type ="submit">Enter search term</button>

            </form>
        


        </section>

    )
}


export default SearchBar