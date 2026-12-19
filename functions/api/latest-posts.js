import {getPosts} from '../../lib/blog.js';
export async function onRequestGet(context) {
 const data=await getPosts(context);
 return new Response(JSON.stringify(data),{status:data.posts.length?200:503,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
}
