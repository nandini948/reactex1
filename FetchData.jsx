import { useEffect,useState } from "react";
function FetchData() {
    const [users,setUsers] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
   .then(res =>res.json())
   .then(data => setUsers(data));
},[]);
return(
    <div>
        <h2>User List</h2>
        <u1>
            {users.map(user =>(
                <li key={user.id}>
                <p>{user.name}</p>
                <p>{user.phone}</p></li>
            ))}
        </u1>
    </div>
);
}
export default FetchData;