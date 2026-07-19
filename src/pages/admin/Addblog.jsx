import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import Quill from 'quill';
import { option } from 'motion/react-client';
const Addblog = () => {

const editorRef=useRef(null)
const QuillRef=useRef(null)


  const [image, setimage] = useState(false);
  const [title, settitle] = useState("");
  const [subtitle, setsubtitle] = useState("");
  const [category, setcategory] = useState("startup");
  const [ispublished, setispublished] = useState(false);

  const generatecontent=async(e)=>{
    e.preventDefault();

  }
  const onsubmithandler = async (e) => {
    e.preventDefault();
  }
  useEffect(()=>{
if(!QuillRef.current && editorRef.current){
  QuillRef.current =new Quill(editorRef.current,{theme:"snow"})
}
  },[])
  return (
    <form onSubmit={onsubmithandler} className='flex-1 bg-blue-50/50 text-gray-600
     h-full overflow-scroll'>
      <div className=" bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded">
        <p>Upload thumbnail</p>
        <label htmlFor="image">
          <img src={!image ? assets.upload_area : URL.createObjectURL(image)} alt="" className='mt-2 h-16 rounded cursor-pointer' />
          <input onChange={(e) => setimage(e.target.files[0])} type="file" id='image' hidden required />
        </label>
        <p className='mt-4'>
          Blog title
        </p>
        <input type="text" placeholder='type here ' required className='w-fullmax-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => settitle(e.target.value)} value={title} />


        <p className='mt-4'>
          Sub title
        </p>
        <input type="text" placeholder='type here ' required className='w-fullmax-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => setsubtitle(e.target.value)} value={title} />

        <p className='mt-4'>
          Blog description
        </p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
          <div ref={editorRef} ></div>
          <button className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5
          rounded hover:underline cursor-pointer' type='button' onClick={generatecontent}>Generate with AI</button>
        </div>


        <p className='mt-4'>
          Blog category
        </p>
        <select onChange={e=>setcategory(e.target.value)} name="category" className='mt-2 px-3 py-2 border text-gray-500
        border-gray-300 outline-none rounded' >
          <option value="">Select category</option>
          {blogCategories.map((item,index)=>{
            return <option key={index} value={item}>{item}</option>
          })}
        </select>

        <div className='flex gap-2 mt-4'>
          <p>
            Publilsh Now
          </p>
          <input type="checkbox" checked={ispublished} className='scale-125 cursor-pointer'
          onChange={e=> setispublished(e.target.checked)}/>
        </div>
        <button type='submit' className='mt-8 w-40 h-10 bg-primary text-white
        rounded cursor-pointer text-sm'>Add Blog</button>




      </div>

    </form>
  )
}

export default Addblog
