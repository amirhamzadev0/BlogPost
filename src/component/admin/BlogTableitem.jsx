import React from 'react'
import { assets } from '../../assets/assets';

const BlogTableitem = ({blogs,fetchBlogs,index}) => {
    const {title,createdAt}=blogs;
    const BlogDate=new Date(createdAt)
  return (
    <tr className='border-y border-gray-300'>
      <th className='px-2 py-4'>{index}</th>
      <td className='px-2 py-4'>{title}</td>
      <td className='px-2 py-4 max-sm:hidden'>{BlogDate.toDateString()}</td>
      <td className='px-2 py-4 max-sm:hidden'>
        <p className={`${blogs.isPublished?"text-green-600" :"text-orange-700"}`}>{blogs.isPublished?"published":"unpublished"}</p>
      </td>
        <td className='px-2 py-4 flex text-xs gap-3'>
            <button className='border px-2 py-0.5 mt-1 rounded cursor-pointer'>
                {blogs.isPublished?"unpublish":"publish"}
            </button>
            <img src={assets.cross_icon} alt="" className='w-8 hover:scale-110
            transition-all cursor-pointer' />
        </td>

    </tr>
  )
}

export default BlogTableitem
