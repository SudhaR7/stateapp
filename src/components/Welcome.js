import React from "react";
import "./welcome.css";
function Welcome({props}){
    return(
        <div className="first">
            <h1>Welcome React First Components</h1>
            Welcome {props}
        </div>
        
    )
    
}
export default Welcome;