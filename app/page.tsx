'use client'
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {

  const [myList, setMyList] = useState([])
  const [author, setAuthor] = useState('')
  const [comment, setComment] = useState('')


  function getPost(){
     fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(json => setMyList(json))
      .catch(error => console.error('Error fetching data:', error));
  }

  function postForm(author: string, title: string){
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      body: JSON.stringify({
        title: author,
        body: comment,        
        userId: 1,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })
      .then((response) => response.json())
      .then((json) => setMyList((prevList) => [...prevList, json]))
  }

  function handleForm(event: React.FormEvent<HTMLFormElement>){
    event.preventDefault()
    postForm(author, comment)
  }

  useEffect(() => {
    getPost()
  }, [])


  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <form onSubmit={handleForm} className="flex p-5 rounded-lg justify-center bg-gray-100">
          <label htmlFor="author">Author name:</label>
          <input type="text" placeholder="Type the author name" value={author} onChange={(e) => setAuthor(e.target.value)}></input>

          <label htmlFor="title">Title:</label>
          <input type="text" placeholder="Type the title" value={comment} onChange={(e) => setComment(e.target.value)}></input>
       
        
        <button type="submit" className="bg-blue-500 text-white rounded-lg p-2 m-2 hover:bg-blue-700">Submit form</button>
        </form>
        <ul>
          {myList?.map((each)=>{
            return(
              <Link href={`/posts/${each?.id}`} key={each?.id}><li>{each.title}</li></Link>
            )
          })}
        </ul>
      </main>
    </div>
  );
}
