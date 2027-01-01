
import TrackList from "./trackList";



function SearchResult(props){
return (
<section className="col-12 col-md-4   p-4">
<h2 className="display-3 text-light">
    Results
</h2>
<TrackList trackList={props.track} isSearch={props.isSearch} add_to_playlist={props.add_to_playlist}/>







</section>


);


}

export default SearchResult;