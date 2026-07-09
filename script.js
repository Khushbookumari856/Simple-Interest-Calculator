async function simpleInterest(){
    const principal=document.getElementById("principal").value;
    const rate=document.getElementById("rate").value;
    const time=document.getElementById("time").value;
    const response=await fetch("http://localhost:3000/SI?principal="+principal+"&rate="+rate+"&time="+time)
    const ans=await response.text();
    document.getElementById("finalResult").innerHTML=ans;
}