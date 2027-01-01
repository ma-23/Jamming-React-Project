
import Track from "./track";


function TrackList(props){
    const arr = props.trackList;

    return (


        <ul className="list-unstyled">
        {
              arr.map((track)=>{
                return <Track name= {track.name} artist = {track.artist} album = {track.album} id = {track.id} key = {track.id} isSearch={props.isSearch} add_to_playlist={props.add_to_playlist}/>
              })
        }


        </ul>
    

);
}


export default TrackList