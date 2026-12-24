let main=document.getElementById("main");
let arr=["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwI6VmMWMJ8TcDHgf8zBIkR6_wqLAQ7bPq9qDLlbSXSA&s=10",
"https://static.vecteezy.com/system/resources/thumbnails/075/535/749/small/cute-kawaii-axolotl-illustration-adorable-pink-amphibian-character-art-vector.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK4j1y-SNeEDqvf8Ukm5_msNFmSXL3jSfj2nS118lCSw&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe63QGyCGNoSR5q-9-Q_zqhSDfmT31A5usvU0hTHbnfg&s=10",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO8KXhLuAROajJSg6VgJXBtA3CyFevZ6i9nYBe7V35WA&s=10"
];
let s="";
for(let i=1;i<=56;i++){
  let r=Math.floor(Math.random()*6)
  s+=`<div class="card">
        <img src=${arr[r]}>
      </div>`;
}
main.innerHTML=s;

// "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwI6VmMWMJ8TcDHgf8zBIkR6_wqLAQ7bPq9qDLlbSXSA&s=10",
// "https://static.vecteezy.com/system/resources/thumbnails/075/535/749/small/cute-kawaii-axolotl-illustration-adorable-pink-amphibian-character-art-vector.jpg",
// "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK4j1y-SNeEDqvf8Ukm5_msNFmSXL3jSfj2nS118lCSw&s=10",
// "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe63QGyCGNoSR5q-9-Q_zqhSDfmT31A5usvU0hTHbnfg&s=10",
// "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO8KXhLuAROajJSg6VgJXBtA3CyFevZ6i9nYBe7V35WA&s=10"
