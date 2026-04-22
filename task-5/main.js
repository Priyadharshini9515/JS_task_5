let first = "";
let second = "";
let operator = "";
const input = document.getElementById("output");
const buttons = document.querySelectorAll("button");
buttons.forEach(button => {
  button.onclick = function () {
    const value = this.innerText;
    switch (value) {
      case "C":
        input.value = "";
        first = "";
        second = "";
        operator = "";
        break;
      case "=":
        if (first && operator && second) {
          const a = Number(first);
          const b = Number(second);
          let result;
          if (operator === "+") 
            {result = a + b;}
          else if (operator === "-") 
            {result = a - b;}
          else if (operator === "*") 
            {result = a * b;}
          else if (operator === "/")
            // { if(b !== 0)
              {result=a/b}
              // else{result="Infinite"}
            // }
          input.value = result;
          first = result;
          second = "";
          operator = "";
        }
        break;
      case "+":
         operator = value;
        input.value = first + operator;
        break;
      case "-":
         operator = value;
        input.value = first + operator;
        break;
      case "*":
         operator = value;
        input.value = first + operator;
        break;
      case "/":
        operator = value;
        input.value = first + operator;
        break;
      default:
        if (operator === "") {
          first =first + value;
          input.value = first;
        } else {
          second =second + value;
          input.value = first + operator + second;
        }
    }
  };
});
