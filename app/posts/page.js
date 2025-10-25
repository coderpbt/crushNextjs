import allPost from '@/lib/allPost/allPost';
import Link from 'next/link';
import React from 'react';

const AllPosts = async () => {
  const blogs = await allPost();

    return (
        <>
           <ul className='grid grid-cols-4 gap-7 mt-3'>
            {
              blogs.map((blog) => 
                <li className='border p-3 border-[#ddd] rounded-lg hover:bg-black hover:text-white' key={blog.id}><Link href={`/posts/${blog.id}`}>{blog.title}</Link></li>
              )
            }
           </ul>
        </>
    );
};

export default AllPosts;