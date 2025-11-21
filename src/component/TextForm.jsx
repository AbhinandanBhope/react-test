import React, {useState}from 'react'

 function TextForm
(props) {
    const handelOnClick =()=>{
        setText("Upper Case Is Click")

    }
    const handelOnChange =()=>{
        console.log("Upper Case Is Click")

    }
    const [text ,setText] =useState('Enter text here');

  return (
    <div>
        <h1>{props.heading}</h1>
        <form>

 
        <div className="mb-3">
  <label  className="form-label">Example textarea</label>
  <textarea value={text} className="form-control" id="mybox" onChange={handelOnChange}  rows="5"></textarea>
</div>
 
  <button className="btn btn-primary"  onClick={handelOnClick} >UpperCase</button>
</form>

    </div>
  )
}

export default TextForm