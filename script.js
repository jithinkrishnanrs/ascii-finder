document.addEventListener("keydown",function(event){

let key=event.key;

document.getElementById("bigKey").textContent=key;


/* sound */

let sound=document.getElementById("keySound");
sound.currentTime=0;
sound.play();


if(key.length===1){

let ascii=key.charCodeAt(0);

document.getElementById("ascii").textContent=ascii;
document.getElementById("binary").textContent=ascii.toString(2);
document.getElementById("hex").textContent="0x"+ascii.toString(16).toUpperCase();

highlightAscii(ascii);

}else{

document.getElementById("ascii").textContent="N/A";
document.getElementById("binary").textContent="N/A";
document.getElementById("hex").textContent="N/A";

}

document.getElementById("keycode").textContent=event.keyCode;

});



/* ASCII TABLE */

document.getElementById("showTable").onclick=function(){

let table=document.getElementById("asciiTable");

table.classList.remove("hidden");

let html="<table><tr><th>Dec</th><th>Char</th><th>Hex</th><th>Binary</th></tr>";

for(let i=32;i<=126;i++){

html+="<tr id='row"+i+"'>";
html+="<td>"+i+"</td>";
html+="<td>"+String.fromCharCode(i)+"</td>";
html+="<td>0x"+i.toString(16).toUpperCase()+"</td>";
html+="<td>"+i.toString(2)+"</td>";
html+="</tr>";

}

html+="</table>";

document.getElementById("tableContent").innerHTML=html;

};


document.getElementById("closeTable").onclick=function(){

document.getElementById("asciiTable").classList.add("hidden");

};



function highlightAscii(code){

let rows=document.querySelectorAll("tr");

rows.forEach(r=>r.classList.remove("highlight"));

let row=document.getElementById("row"+code);

if(row) row.classList.add("highlight");

}