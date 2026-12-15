let Btnone = document.getElementById('btn-one');
let Btntwo = document.getElementById('btn-two');
let Btnthree = document.getElementById('btn-three');
let Btnfour = document.getElementById('btn-four');

// one
Btnone.addEventListener('click',function(){
    if(Btnone.style.backgroundColor === "black"){
        Btnone.style.backgroundColor = "red";
    }
    else if(Btnone.style.backgroundColor === "red"){
        Btnone.style.backgroundColor = "yellow";
    }
    else{
    Btnone.style.backgroundColor = "green";
    }
});
// two

Btntwo.addEventListener('click',function(){
    if(Btntwo.style.backgroundColor === "red"){
        Btntwo.style.backgroundColor = "black";
    }
    else if(Btntwo.style.backgroundColor === "black"){
        Btntwo.style.backgroundColor = "yellow";
    }
    else{
    Btntwo.style.backgroundColor = "green";
    }
});
// three
Btnthree.addEventListener('click',function(){
    if(Btnthree.style.backgroundColor === "green"){
        Btnthree.style.backgroundColor = "black";
    }
    else if(Btnthree.style.backgroundColor === "black"){
        Btnthree.style.backgroundColor = "yellow";
    }
    else{
    Btnthree.style.backgroundColor = "red";
    }
});
// four

Btnfour.addEventListener('click',function(){
    if(Btnfour.style.backgroundColor === "yellow"){
        Btnfour.style.backgroundColor = "black";
    }
    else if(Btnfour.style.backgroundColor === "black"){
        Btnfour.style.backgroundColor = "green";
    }
    else{
    Btnfour.style.backgroundColor = "red";
    }
});