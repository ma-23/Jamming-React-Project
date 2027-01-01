
import TrackList from "./trackList";



function PlayList(props){
    const handleNameChange = (e)=>{

        props.handlePlayListName(e.target.value)
    }
   
    

    return (
        <section className="col-12 col-md-4 p-4">
        <form id = "playlist_name" >
        <input className ="form-control form-control-lg mb-3" type = "text" name="playlistName" value = {props.playListName} onChange={handleNameChange} />
        </form>
        <TrackList trackList = {props.playList} isSearch={props.isSearch}/>

        

        <button type="submit" form="playlist_name" className="btn btn-success mt-3">
            Send to Spotify
        </button>



        </section>

    );
}


export default PlayList