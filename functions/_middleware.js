import {getPosts} from '../lib/blog.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function onRequest(context){
 const path=new URL(context.request.url).pathname;
 if(context.request.method!=='GET'||!['/','/index.html'].includes(path)) return context.next();
 let response=await context.next();
 if(!response.ok||!response.headers.get('content-type')?.includes('text/html')) return response;
 const headers=new Headers(response.headers);headers.set('Cache-Control','no-store');response=new Response(response.body,{status:response.status,headers});
 try {
 const data=await getPosts(context);
 if(!data.posts.length) return response;
 const cards=data.posts.map(p=>`<a class="blog-card" href="${esc(p.link)}" target="_blank" rel="noopener"><small>블로그 최신 게시글 ↗</small><h3>${esc(p.title)}</h3><time datetime="${esc(p.date)}">${esc(new Date(p.date).toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'}))}</time></a>`).join('');
 const status=`통합 최신 ${data.posts.length}건 · ${data.stale?'이전 수집 자료 (갱신 지연)':data.warnings.length?'일부 수집 지연':'자동 수집 완료'}`;
 return new HTMLRewriter().on('#blog-grid',{element(e){e.setInnerContent(cards,{html:true});e.setAttribute('data-server-rendered','true');}}).on('#blog-status',{element(e){e.setInnerContent(status);}}).transform(response);
 } catch {return response;}
}
