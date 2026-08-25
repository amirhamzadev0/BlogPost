import React, { useEffect, useRef, useState } from 'react';
import { assets, blogCategories } from '../../assets/assets';
import Quill from 'quill';
import 'quill/dist/quill.snow.css'; // Make sure Quill CSS is imported
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Addblog = () => {
  const { axios } = useAppContext(); // Fixed hook call
  const [isAdding, setIsAdding] = useState(false); // Default to false when loading initial form

  const editorRef = useRef(null);
  const QuillRef = useRef(null);

  const [image, setimage] = useState(false);
  const [title, settitle] = useState("");
  const [subtitle, setsubtitle] = useState("");
  const [category, setcategory] = useState("Startup");
  const [ispublished, setispublished] = useState(false);

  const onsubmithandler = async (e) => {
    e.preventDefault();
    if (!image) return toast.error("Please upload a thumbnail image.");

    try {
      setIsAdding(true);
      const blog = {
        title,
        subtitle,
        description: QuillRef.current.root.innerHTML,
        category,
        ispublished
      };

      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog));
      formData.append("image", image);

      const { data } = await axios.post("/api/blog/add", formData);
      if (data.success) {
        toast.success(data.message);
        setimage(false);
        settitle("");
        setsubtitle("");
        QuillRef.current.root.innerHTML = "";
        setcategory("Startup");
        setispublished(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAdding(false);
    }
  };

  const handleGenerateAI = async () => {
    // Implement AI content generation logic here
    toast.error("AI Generation feature not implemented yet.");
  };

  useEffect(() => {
    if (!QuillRef.current && editorRef.current) {
      QuillRef.current = new Quill(editorRef.current, { theme: "snow" });
    }
  }, []);

  return (
    <form onSubmit={onsubmithandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      <div className="bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded">
        <p>Upload thumbnail</p>
        <label htmlFor="image">
          <img 
            src={!image ? assets.upload_area : URL.createObjectURL(image)} 
            alt="Thumbnail preview" 
            className='mt-2 h-16 rounded cursor-pointer object-cover' 
          />
          <input onChange={(e) => setimage(e.target.files[0])} type="file" id='image' hidden required />
        </label>

        <p className='mt-4'>Blog title</p>
        <input 
          type="text" 
          placeholder='type here' 
          required 
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => settitle(e.target.value)} 
          value={title} 
        />

        <p className='mt-4'>Sub title</p>
        <input 
          type="text" 
          placeholder='type here' 
          required 
          className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
          onChange={(e) => setsubtitle(e.target.value)} 
          value={subtitle} 
        />

        <p className='mt-4'>Blog description</p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
          <div ref={editorRef}></div>
          <button 
            className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer z-10' 
            type='button' 
            onClick={handleGenerateAI}
          >
            Generate with AI
          </button>
        </div>

        <p className='mt-4'>Blog category</p>
        <select 
          onChange={e => setcategory(e.target.value)} 
          value={category}
          name="category" 
          className='mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded' 
        >
          <option value="">Select category</option>
          {blogCategories.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>

        <div className='flex gap-2 mt-4 items-center'>
          <p>Publish Now</p>
          <input 
            type="checkbox" 
            checked={ispublished} 
            className='scale-125 cursor-pointer'
            onChange={e => setispublished(e.target.checked)}
          />
        </div>

        <button 
          disabled={isAdding} 
          type='submit' 
          className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm disabled:opacity-50'
        >
          {isAdding ? "Adding..." : "Add Blog"}
        </button>
      </div>
    </form>
  );
};

export default Addblog;