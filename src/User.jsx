function UserCard(props){
    return(
        <>
        <h1>{props.name}</h1>
        <h2>Age: {props.age}</h2>
        <p>Status: {props.online ? "online" : "not online"}</p>
        </>
    )
}

export default UserCard;