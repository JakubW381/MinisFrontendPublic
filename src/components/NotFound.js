import React from "react";

const NotFound = ({error, desc}) => {
    return (
      <div style={{ color: 'white', textAlign: 'center', padding: '3rem' }}>
        <h1>{error}</h1>
        <p>{desc}</p>
      </div>
    );
  };
  
  export default NotFound;
  