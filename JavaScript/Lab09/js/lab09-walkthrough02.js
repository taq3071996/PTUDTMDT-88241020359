/* code goes here */
var stories = document.getElementById("stories");
for (i=0;i<stories.childNodes.length; i++)
{
console.log("child " + i + " =" + stories.childNodes[i] +
" nodeType=" + stories.childNodes[i].nodeType);
}

var stories = document.getElementById("stories");
for (var i = 0; i < stories.childNodes.length; i++) {
  console.log("child " + i + " =" + stories.childNodes[i] + " nodeType=" + stories.childNodes[i].nodeType);
  
  // Kiểm tra nếu không phải text node (nodeType == 1 là phần tử HTML)
  if (stories.childNodes[i].nodeType != 3) {
    stories.childNodes[i].style.backgroundColor = "green";
  }
}