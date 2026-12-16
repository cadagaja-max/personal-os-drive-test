export const version='1.0';
export function render(root){root.replaceChildren();const p=document.createElement('p');p.textContent='v1.0：従来版の機能';const b=document.createElement('button');b.textContent='基本機能をテスト';const out=document.createElement('p');b.onclick=()=>out.textContent='v1.0 基本機能：成功';root.append(p,b,out);}
