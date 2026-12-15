if(typeof window.addEventListener==='function')window.addEventListener('popstate',()=>restoreRoute());
if(!restoreRoute())render();
