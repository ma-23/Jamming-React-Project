



function Track(props){
    const handleButtonClick = ()=>{
        props.add_to_playlist(props.id)

    }


return (
    <li id = {props.id} className=" bg-dark text-light m-2 border border-success rounded border-3  list-group-item d-flex justify-content-between">
    <div>
    <h2>{props.name}</h2>
    <p>{props.artist}|{props.album}</p>
    </div>
    <button className={"btn "+((props.isSearch)?"btn-success":"btn-danger")} onClick={handleButtonClick}>{(props.isSearch)?"+":"-"}</button>




    </li>
)


}

export default Track;