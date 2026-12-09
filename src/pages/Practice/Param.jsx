import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Param() {
    const { id, name } = useParams();
    const navigate = useNavigate();

    function handleClick(e) {
        e.preventDefault();
        navigate("/about");
    }
  return (
    <div>
      <h2>User Details</h2>
      <p>User Id: {id}</p>
      <p>Username: {name}</p>
        <br />
      <button type='submit' className='btn btn-primary' onClick={handleClick}>Go to AboutPage</button>
    </div>
  )
}

export default Param
