import { useState } from 'react'

function App() {
  const [ formPost, setFormPost] = useState({
    author: "",
    title: "",
    body: "",
    public: true,
  });

  function aggiornaFormPost(e) {
    setFormPost({
      ...formPost,
      [e.target.name]: e.target.value
    });
  }

  return (
    <>
      <input
       type="text"
       value={formPost.author}
       onChange={aggiornaFormPost}
       name='author' 
      />
      <input
       type="text"
       value={formPost.title}
       onChange={aggiornaFormPost}
       name='title'
      />
      <input
       type="text"
       value={formPost.body}
       onChange={aggiornaFormPost}
       name='body' 
      />
      <input
       type="text"
       value={formPost.public}
       onChange={aggiornaFormPost}
       name='public' 
      />
    </>
  )
}

export default App
