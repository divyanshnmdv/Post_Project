import React, { useEffect, useState } from 'react'
import axios from "axios"


const Feed = () => {

    const [posts, setPosts] = useState([])
    useEffect(()=>{
        axios.get("http://localhost:3000/create-post").then((res)=>{
            console.log(res.data)
            setPosts(res.data.post)
        })
    },[])
    

  return (
    <section className="feed-section"> 
    {
        posts.length> 0 ?(posts.map((post)=>
        <div key={post._id} className='post-card'>
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
        </div>)) 
        :
        (
            <h1>No Post Available</h1>
        )
    }

    </section>
  )
}

export default Feed