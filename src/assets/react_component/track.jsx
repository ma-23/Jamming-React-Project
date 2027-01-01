



function Track(props){
    const handleButtonClick = ()=>{
        props.add_to_playlist(props.id)

    }


return (
    <li id = {props.id} className="m-2 border border-success rounded border-3 shadow">
    <h2>{props.name}</h2>
    <p>{props.artist}|{props.album}</p>
    <button className={"btn "+((props.isSearch)?"btn-success":"btn-danger")} onClick={handleButtonClick}>{(props.isSearch)?"+":"-"}</button>




    </li>
)


}

export default Track;