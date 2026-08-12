        const btn0 = document.querySelector("#btn0");
        const para = document.querySelector("#p0");
        para.textContent = "stranger";
        btn0.textContent = "add friend";
       let s = 0;
        btn0.addEventListener("click",()=>{
          if(s === 0 ){
            para.textContent = "friend";
            para.style.color = "green";
            btn0.style.background = "green";
            btn0.innerText = "remove friend";
            s = 1;
          }else{
           para.textContent = " stranger";
            para.style.color = "red";
            para.style.backgroundColor = "white";
            btn0.style.background = "red";
           btn0.innerHTML = "add friend";
           s = 0;
          }
        });