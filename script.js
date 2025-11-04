// 버튼과 디스플레이를 불러와버리깅
const display = document.querySelector(".calculator-display");
const buttons = document.querySelectorAll(".button");

let firstOperand = null; //첫 피연산자
let operator = null; // 선택된 연산자
let secondOperand = false; //연산자 직후  , 계산 결과 직후 : 다음 숫자는 새로 입력한다
// 같은 거 여러개 나와서 마지막에 만든 녀석들
// const getDisplay = () => display.textContent
// const writeDisplay = (value) => {
//   display.textContent = value;
// };
// calculate 함수에 매개변수 세개.
function calculate(pp, op, ii) {
  //문자니까 숫자로
  const a = parseFloat(pp.replace(/,/g, ""));
  const b = parseFloat(ii.replace(/,/g, ""));

  let out;
  switch (op) {
    case "+":
      out = a + b;
      break;
    case "-":
      out = a - b;
      break;
    case "*":
      out = a * b;
      break;
    case "÷":
      out = b === 0 ? "NaN " : a / b;
      break;
    default:
      return ii;
  }
  return out
    .toString()
    .slice(0, 16)
    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
  // 숫자 > 문자열 반환
}

// forEach로 한번 순회하라고릴라
buttons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    //지금 클릭된 버튼의 value 출력하삼겹살
    const value = event.target.value;
    console.log(value);

    //부정문 => 숫자 버튼이 숫자인 경우
    if (!isNaN(value)) {
      if (display.textContent.length >= 16) return;
      if (secondOperand) {
        //연산자 / 결과 직후라면
        display.textContent = value;
        //기존 화면값을 지우고, 지금 누른 숫자(value)로 덮음
        secondOperand = false; //이후엔 다시 이어붙이기 모드
      } else {
        //평소 숫자 입력 직후 일떄
        // 일반 숫자 입력
        if (display.textContent === "0") {
          display.textContent = value; // 0이면 교체
        } else {
          display.textContent += value; // 이어붙이기
          const add = display.textContent // 벨류값 > 디플콘 > > 원하는 ??
            .toString()
            .replace(/,/g, "")
            .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
          display.textContent = add;
        }
      }
      return;
    }
    // 소수점 . 버튼일 때만 실행
    if (value === ".") {
      if (secondOperand) {
        display.textContent += "."; // 연산 직후 새 숫자 시작 // << 결과에 0.나와서 = .으로 바꿈
        secondOperand = false;
        return;
      }
      if (!display.textContent.includes(".")) {
        //중복 막기 위한 부정문 .이 없을떄
        display.textContent += ".";
      }
      return;
    }
    // 초기화 버튼 눌렀을 때
    if (value === "clear") {
      // 상태까지 리셋.
      display.textContent = "0";
      firstOperand = null;
      operator = null;
      secondOperand = false;
      return;
    }
    // 연산자 버튼 (+, -, ×, ÷)
    if (button.classList.contains("operator")) {
      if (firstOperand === null) {
        firstOperand = display.textContent; //첫 피연산자 저장
      } else if (!secondOperand) {
        // 이미 첫 숫자와 연산자가 있을 때 → 계산 후 결과 표시
        const result = calculate(firstOperand, operator, display.textContent);
        display.textContent = result;
        firstOperand = result; // 결과를 다음 계산의 첫 피연산자로 저장
      }
      operator = value; // 새 연산자로 덮기
      secondOperand = true; // 다음 숫자 새로 입력
      console.log("first:", firstOperand, "op:", operator);
      return;
    }

    // = 버튼 눌렀을 때 계산
    if (value === "=") {
      if (firstOperand !== null && operator !== null && !secondOperand) {
        const result = calculate(firstOperand, operator, display.textContent);
        // console.log(typeof result);
        display.textContent = result;
        firstOperand = null; // 이번 계산 종료
        operator = null;
        secondOperand = true; // 다음 숫자는 새로 입력
      }
      return;
    }
  });
});
