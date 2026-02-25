// alert("hello");

function ct(){
    let a = new Date();
    // console.log(a.getMinutes());
    let b = a.toLocaleString('en-us',{
        timeZone:'Asia/kolkata'
    })
  let c =  a.toLocaleString('en-us',{
        timeZone:'America/chicago'
          })
  let d =  a.toLocaleString('en-us',{
        timeZone:'Asia/Dubai'
    })
    document.getElementById('India').innerHTML= "India"+b;
    document.getElementById('America').innerHTML= "America"+c;
    document.getElementById('Dubai').innerHTML= "Dubai"+d;
} 
ct();

// setTimeout(()=>{
//     console.log("hello")

// })

setInterval(ct,1000)
