
import TrackList from "./trackList";



function SearchResult(props){
return (
<section>
<h2 className="display-3">
    Results
</h2>
<TrackList trackList={props.track} isSearch={props.isSearch} add_to_playlist={props.add_to_playlist}/>







</section>


);


}

export default SearchResult;