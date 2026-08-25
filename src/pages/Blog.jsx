import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, blog_data, comments_data } from '../assets/assets'
import { div } from 'motion/react-client'
import Nabvar from '../component/Navbar'
import moment from 'moment';
import Footer from '../component/Footer'
import Loader from '../component/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
const Blog = () => {
  const { id } = useParams()
  const {axios}=useAppContext();

  const [data, setdata] = useState(null);
  const [comment, setcomment] = useState([]);
  const [name, setname] = useState("");
  const [content, setcontent] = useState("");

  const fetchblogdata = async () => {
    try {
      const {data}=await axios.get(`/api/blog/${id}`)
      data.success?setdata(data.blog):toast.error(data.message)
    } catch (error) {
     toast.error(error.message) 
    }
  }
  const fetchcomments=async()=>{
    try {
      const {data}=await axios.post("api/blog/comments",{blogId:id})
      if(data.success){
        setcomment(data.comment);
      }else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }
  const addComment=async ()=>{
    e.preventDefault();
    try {
      const {data}=await axios.post("api/blog/add-comment",{blogId:id,name,content})
      if(data.success){
        toast.success(data.message)
        setname("")
        setcontent("")

      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  useEffect(() => {
    fetchcomments();
    fetchblogdata();
  }, [])
  return data ? (
    <div>
      
      <Nabvar />
      <img src={assets.gradientBackground} alt="bg" className='absolute
       -top-50 -z-1 opacity-50' />

      <div className='text-center mt-20 text-gray-600'>
        <p className='text-primary py-4 font-medium'>Published on {moment(data.createdAt).format("MMMM Do YYYY")}</p>
        <h1 className='text-2xl sm:text-5xl font-semibold
         max-w-2xl mx-auto text-gray-800'>{data.title}</h1>
        <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
        <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm
         border-primary/35 bg-primary/5 font-medium text-primary'>amir hamza</p>
      </div>
      {/* blog body */}
      <div className="mx-5 max-w-5xl md:mx-auto my-10 mt-6">
        <img src={data.image} className='rounded-3xl mb-5'></img>
        <div className='rich-text mx-w-3xl mx-auto' dangerouslySetInnerHTML={{__html:data.description}}>

        </div>
        {/* comment section */}
        <div className='mt-14 mb-10 max-w-3xl mx-auto'>
        <p className='font-semibold mb-4'>Comments ({comment.length})</p>
        <div className='flex flex-col gap-4'>
        {comment.map((item,index)=>{
          return (
            <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'>
              <div className='flex items-center gap-2 mb-2'>
                <img src={assets.user_icon} className='w-6'></img>
                <p className='font-medium'>{item.name}</p>
              </div>
                <p className='text-sm max-w-md ml-8'>{item.content}</p>
                <div className='absolute right-4 bottom-3 flex items-center gap-2 text-xs'>{moment(item.createdAt).fromNow()}</div>
            </div>
          )
        }
          
        )}
        </div>
        </div>
        {/* add comment */}
        <div className='max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Add your comment</p>
          <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>
          <input onChange={(e)=>setname(e.target.value)} value={name} type="text" placeholder='Name' required className='w-full
          p-2 border border-gray-300 rounded outline-none' />
          <textarea onChange={(e)=>setcontent(e.target.value)} value={content} className='w-full p-2 border border-gray-300 rounded outline-none h-48' placeholder='Comment' required></textarea>
          <button type='submit' className='bg-primary text-white rounded p-2 px-8 hover:scale-105 transition-all cursor-pointer'>Submit</button>
          </form>
        </div>
{/* social link share button*/}
          <div className='my-24 max-w-3xl mx-auto'>
            <p className='font-semibold my-4'>Share this article on social media</p>
            <div className='flex'>
              <img src={assets.facebook_icon} alt="" width={50}  />
              <img src={assets.twitter_icon} alt="" width={50} />
              <img src={assets.googleplus_icon} alt="" width={50} />
            </div>
          </div>


      </div>
      <Footer/>
    </div>
  ) : <div>
    <Loader/>
  </div>
}

export default Blog
