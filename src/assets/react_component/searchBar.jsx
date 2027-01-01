import { useState } from "react"





function SearchBar(){
const [searchTerm,setSearchTerm] = useState("");

const handleSearchChange = (event)=>{
   
    setSearchTerm(event.target.value)
}


    return (
        <section className="row   py-5 justify-content-center align-items-center">
            <form className="col-12 col-md-8 d-flex gap-2 justify-content-center">
        
                <input classname = "input-control "name = "search_term" id = "search_term" type = "text" value={searchTerm} onChange={handleSearchChange}/>
                <button className="btn btn-outline-success" type ="submit">Enter search term</button>

            </form>
        


        </section>

    )
}


export default SearchBar