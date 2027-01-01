
import TrackList from "./trackList";



function PlayList(props){
    const handleNameChange = (e)=>{

        props.handlePlayListName(e.target.value)
    }
   
    

    return (
        <section>
        <form id = "playlist_name" >
        <input type = "text" name="playlistName" value = {props.playListName} onChange={handleNameChange} />
        </form>
        <TrackList trackList = {props.playList} isSearch={props.isSearch}/>

        

        <button type="submit" form="playlist_name" className="btn btn-success">
            Send to Spotify
        </button>



        </section>

    );
}


export default PlayList