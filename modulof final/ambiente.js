var num=[5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

for(var i=0; i<num.length; i++){
    console.log(num[i]);

    let pos=num.indexOf(num[4]);
    console.log(`O valor 25 está na posição ${pos}`);
}