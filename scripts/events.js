// let equvalent = '';s  
// let ifcalcud = false
// function showNumber(num) {
//     if(num === undefined) num = '';

//        let input = document.getElementById('screen');

//         if(num === "X" || num === "%" || num === "÷" || num === "+" || num === "-" || num === "." || num === "0"){
//             if(input.value !== "" && input.value !== "Error" && ifcalcud === false){
//                 input.value += num
//             }else{
//                 if(input.value === ""){
//                 }
//         }
//         }else{
//             input.value += num;
//         }
//         input.scrollLeft = input.scrollWidth;
// }
// function calculate(num) {
//     let input = document.getElementById('screen');
//     if(num === "*" || num === "%" || num === "/" || num === "+" || num === "-" || num === "." || num === "=" ||  num === "0"){
//         if(equvalent !== "")
//         if(num != "="){
//             equvalent += num;
//             console.log(equvalent);
//         }
//         if(num === "="){
//                 ifcalcud = true
//         try {
//             input.value = eval(equvalent);
//         } catch (e) {
//             input.value = 'Error';
//         }
//                 equvalent =""
//         }

//     }else{
//         if(num != "="){
//             equvalent += num;
//             console.log(equvalent);
//         }
//         if(num === "="){
//                 ifcalcud = true
//         try {
//             input.value = eval(equvalent);
//         } catch (e) {
//             input.value = 'Error';
//         }
//                 equvalent =""
//         }
//         if(ifcalcud && num != "="){
//             input.value = num
//             ifcalcud = false
//         }        
//     }


// }
// function clearScreen() {
//     let input = document.getElementById('screen');
//     input.value = '';
//     equvalent = '';
// }
// function deletelast(){
//     let input = document.getElementById('screen');
//     input.value = input.value.slice(0, -1);
//     equvalent = equvalent.slice(0, -1);
//     if(ifcalcud){
//         equvalent = '';
//         input.value = '';
//     }
// }
let cursorPos =0
let equation = ""
function showNumber(number){
    if(number != "="){
    let screen = document.getElementById("screen");
  screen.value = screen.value.slice(0, cursorPos) + number + screen.value.slice(cursorPos);
  cursorPos ++;
    }

    if(number == "X" ){
        number = "*"

    }else if(number == "÷"){
        number = "/"
    }
    if(number != "="){
        cursorPos -= 1
      equation = equation.slice(0,cursorPos) + number + equation.slice(cursorPos)
               cursorPos += 1
    }
    if(number == "="){

    let resultScreen = document.getElementById("resultScreen");
       try{
               let res = culc(equation);
               if(res == undefined){
                resultScreen.value = "0"
                return;
               }
                resultScreen.value = res
                console.log(res);
                console.log(equation);

       } catch (e){
                resultScreen.value = e
                console.log(equation);
                
       }

    }
};

function backSpace(){
    let screen = document.getElementById("screen")
  screen.value = screen.value.slice(0, cursorPos -1) + screen.value.slice(cursorPos);
   equation = equation.slice(0, -1);
   cursorPos --
};


function cleaner() {
    let screen = document.getElementById("screen")
    let resultScreen = document.getElementById("resultScreen")
    screen.value = ""
    equation = ""
    resultScreen.value = ""
    cursorPos = 0 
}
function move(direction){
        let screen = document.getElementById("screen")

    updateCursor()
    if(direction == "left"  && cursorPos > 0 ){
        cursorPos --
    }
    if(direction == "right" && screen.value.length > cursorPos){
        cursorPos ++
    }
}

function updateCursor() {
  const input = document.getElementById('screen');
  input.focus(); // نخلي المؤشر ظاهر
  input.setSelectionRange(cursorPos, cursorPos);
}
document.getElementById('screen').addEventListener('keydown', e => e.preventDefault());
setInterval(() => {
    updateCursor()
}, 10);