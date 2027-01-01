import { useState } from 'react'
import SearchBar from './assets/react_component/searchBar'
import './App.css'
import SearchResult from './assets/react_component/searchResults'
import PlayList from './assets/react_component/playList'

function App() {
  const [tracks, setTracks] = useState([{name:"mahmoud",artist:"mah",album:"dfd",id:"33"},{name:"Eyad",artist:"ea",album:"df",id:"231"}])
   const[playListName,setPlayListName] = useState("");
   const [playListTrack,setPlayListTrack]  = useState([]);

   const add_to_playlist = (track_id) =>{
    //get the object from tracks
    const track = tracks.find((obj)=>obj.id === track_id);
    //check if it already exist in playlistTrack
    const isAlreadyInPlayList = playListTrack.some((obj)=>obj.id===track_id);
    //If it doesn't exist, then add to list
    if(!isAlreadyInPlayList){
      setPlayListTrack((prev)=>[track,...prev])
      //also remove the track from the tracks.
      setTracks((prev) =>prev.filter((obj)=>obj.id !== track_id))
    }
   }




   
   const handlePlayListName = (name)=>{
    setPlayListName(name);
   }

  return (
    <>
        <header className ="d-flex justify-content-center bg-success text-light">
          <h1 className='display-1'>Jamming</h1>
        </header>
        <main className='container-fluid  min-vh-100 bg-color'>

          <SearchBar/>
          <section className='row  justify-content-between'>

            <SearchResult track={tracks} isSearch={true} add_to_playlist={add_to_playlist}/>
            <PlayList isSearch = {false} handlePlayListName={handlePlayListName} playListName= {playListName} playList={playListTrack}/>
          </section>
        </main>
        



      
    </>
  )
}

export default App
