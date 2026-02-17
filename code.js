let zoneaffichage = document.querySelectorAll(".zoneaffichage span");
let start = document.getElementById("start");
let stop = document.getElementById("Pause");
let reset = document.getElementById("Reset");
let h,s,ms,min,temp;
h=0;
min=0;
ms=0;
s=0;
temp=0;
function update(){
    ms++;
    if(ms===12){
        ms=1;
        s++
    }
    if(s===60){
        s=0;
        min++;
    }
    if(min===60){
        min=0;
        h++;
    }
    zoneaffichage[0].innerText = h + "h :"
    zoneaffichage[1].innerText = min + "min :"
    zoneaffichage[2].innerText = s + "s :"
    zoneaffichage[3].innerText = ms + "ms"

}
    start = true;
    function Start(){
        if(start === true){
        temp = setInterval(update,100);
        start = false;
        }
    }
    function Stop(){
       clearInterval(temp)
       start = true;
      }
    function RESET(){
        h=0;
    min=0;
    ms=0;
    s=0;
        zoneaffichage[0].innerText = h + "h :"
        zoneaffichage[1].innerText = h + "min :"
        zoneaffichage[2].innerText = h + "s :"
        zoneaffichage[3].innerText = h + "ms"
        clearInterval(temp)
        start = true;
    }
console.log(zoneaffichage)