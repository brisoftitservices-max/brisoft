
const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d');
let w,h,particles=[];
function resize(){w=canvas.width=window.innerWidth;h=canvas.height=420}
window.onresize=resize;resize();
for(let i=0;i<80;i++)particles.push({
x:Math.random()*w,y:Math.random()*h,
vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6
});
function draw(){
ctx.clearRect(0,0,w,h);
particles.forEach(p=>{
p.x+=p.vx;p.y+=p.vy;
if(p.x<0||p.x>w)p.vx*=-1;
if(p.y<0||p.y>h)p.vy*=-1;
ctx.fillStyle='rgba(255,255,255,.6)';
ctx.fillRect(p.x,p.y,2,2);
});
requestAnimationFrame(draw);
}
draw();
