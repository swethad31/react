import React ,{useState, useEffect} from 'react'
import './App.css';

const App = () => {
  const[users, setUsers] = useState([]);
  const[loading, setLoading] = useState([]);
  const[error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  },[]);

  async function fetchUsers() {
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if(!response.ok){
        throw new Error("failed to fetch data");
      }
      const data = await response.json();
      setUsers(data);
    }
    catch(err){
      setError(err.message);
    }finally{
      setLoading(false);
    }
    
  }

  return (
    <div className='user-container'>
      <h2>User List</h2>
      {loading && <p>Loading users....</p>}
      {error && <p className='error'>{error}</p>}
      {!loading && !error && (
        <ul>
        {users.map((user) =>(
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Company: {user.company?.name}</p>
          </li>
        ))}
        </ul>
      )}
    </div>
  );
}

export default App