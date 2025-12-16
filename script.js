    const screen =document.querySelector(".screen") ;
    const btn = document.getElementById("btn");
    const btnac = document.getElementById("ac");
    const btndel = document.getElementById("del");
    const btnplusminus = document.getElementById("plmi");
    const btneq = document.getElementById("eq");
    const btnone = document.getElementById("btn-one");
    const btntwo = document.getElementById("btn-two");
    const btnthree = document.getElementById("btn-three");
    const btnfour = document.getElementById("btn-four");
    const btnfive = document.getElementById("btn-five");
    const btnsix = document.getElementById("btn-six");
    const btnseven = document.getElementById("btn-seven");
    const btneight = document.getElementById("btn-eight");
    const btnnine = document.getElementById("btn-nine");
    const btnporwc = document.getElementById("btn-porwc");
    const btndot = document.getElementById("btn-dot");
    const btnminus = document.getElementById("minus");
    const btnplus = document.getElementById("plus");
    const btndivi = document.getElementById("divi");
    const btnmul = document.getElementById("mul");
    const btnop = document.getElementById("percent");


    btnac.addEventListener("click", function(){
    screen.textContent = "0";
    }); 
    btnone.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "1";
    });
    btntwo.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "2";
    });
    btnthree.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "3";
    });

    btnfour.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "4";
    });

    btnfive.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "5";
    });

    btnsix.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "6";
    });

    btnseven.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "7";
    });

    btneight.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "8";
    });
    btnnine.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "9";
    });

    btnporwc.addEventListener("click", function(){
    if (screen.textContent == "0"){
        screen.textContent = ""
    }
    screen.textContent += "0";
    });

    btndot.addEventListener("click", function() {
        if (screen.textContent === "0") {
        screen.textContent = "0.";
        return;
        }
        if (screen.textContent.includes(".")) {
        return;
        }
        screen.textContent += ".";
    });

    let num1;
    let op;

    btnplus.addEventListener('click', function(){
    num1 = +screen.textContent;
    screen.textContent = "0";
    //    console.log(num1)

    op = "btnplus";
    });

    btnminus.addEventListener('click', function(){
    num1 = screen.textContent;
    screen.textContent = "0";
    //    console.log(num1)

    op = "btnminus";
    });

    btndivi.addEventListener('click', function(){
    num1 = screen.textContent;
    screen.textContent = "0";
    //    console.log(num1)

    op = "btndivi";
    });

    btnmul.addEventListener('click', function(){
    num1 = screen.textContent;
    screen.textContent = "0";
    //    console.log(num1)

    op = "btnmul";
    });



    btneq.addEventListener('click', function(){
        let num2 = +screen.textContent;
        let result;
        if (op === "btnplus"){
            result = num1 + num2;

        } else if (op === "btnminus"){
            result = num1 - num2;
        } else if (op === "btndivi"){
            result = num1 / num2;
        } else if(op === "btnmul"){
            result = num1 * num2;
        } 
        

        screen.textContent = result;
    })

    btnop.addEventListener('click', function(){
        let num3 = +screen.textContent;
        let result = num3 / 100;
        screen.textContent = result;
    });


    btnplusminus.addEventListener('click', function(){
        let num = +screen.textContent;
        let result;
        if (num > 0){
            result = "-" + num;
        } else if (num < 0) {
            result = num.slice(1);
        }

        screen.textContent = result;
    })

    btndel.addEventListener('click', function(){
        let num = screen.textContent;
        let result;   
        result = num.slice(0, num.length - 1)
        screen.textContent = result;
    })

    document.addEventListener('keyup', function(event){
        console.log(event.key)
    })

    document.addEventListener("keyup", function(event){
    if (screen.textContent == "0"){
        screen.textContent = ""
        
    }

    if("0123456789".includes(event.key)){
        screen.textContent += event.key
    }

    
    });

    const sound = new Audio("click.mp3");

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        sound.currentTime = 0;
        sound.play();
    });
});

document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key)) {
        screen.textContent += key;
    }

   
    if (["+", "-", "*", "/", "%"].includes(key)) {
        screen.textContent += ` ${key} `;
    }

    
    if (key === "Enter") {
        try {
            screen.textContent = eval(screen.textContent);
        } catch {
            screen.textContent = "Error";
        }
    }


    if (key === "Backspace") {
        screen.textContent = screen.textContent.slice(0, -1);
    }

   if (key === "Escape") {
        screen.textContent = "";
    }
});