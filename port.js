console.log("Welcome to Anjun Saini Portfolio!");
let i=0,text = "Hello , I'm Anjun Saini";
function type()
{
document.getElementByID("typing").textContent = text.slice(0,i++);
if (i=>text.length) setTimeout(type, 100);
}
type();