'use client'
import { useEffect, useState } from "react";

export default function Details(props: PageProps<'/posts/[id]'>) {
  const [myComments, setMyComments] = useState([])
  const { id } = props.params

  function getPostDetails(){
       fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        .then(response => response.json())
      .then(json => setMyComments(json))
      .catch(error => console.error('Error fetching data:', error));
  }

  useEffect(() => {
    getPostDetails()
  }, [])



  return <div className="bg-gray-100">
    
    <h1>Post ID: {id}</h1>
    <ul>
      {myComments?.map((comment)=>{
        return(
          <div className="flex gap-2 bg-amber-200 rounded-lg m-5 p-5">
          <li key={comment?.id} >
            <div>Author: {comment?.name}</div>
            <div>Email: {comment?.email}</div>
            <div>Comment:  {comment?.body}</div>
           </li>
           </div>
        )
      })}
    </ul> 
  </div>
}