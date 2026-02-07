/*function signature/sample */
function newPrice(currentPrice, discount) {
  // You have to write your code here
  let finalPrice = currentPrice - (currentPrice * discount) / 100;
  if (
    discount > 0 &&
    discount < 100 &&
    typeof currentPrice === "number" &&
    typeof discount === "number"
  ) {
    return finalPrice.toFixed(3);
  } else {
    return "Invalid";
  }
}

/*function signature/sample */
function validOtp(otp) {
  // You have to write your code here
  if (typeof otp !== "string") {
    return "Invalid";
  }
  if (typeof otp === "string" && otp.length === 8 && otp.startsWith("ph")) {
    return true;
  } else if (otp.length !== 8 || !otp.startsWith("ph")) {
    return false;
  } else {
    return "Invalid";
  }
}

/*function signature/sample */
function finalScore (omr) {
          //write your code here
          let totall= 0;
          for (let key in omr) {
                totall =omr[key]+totall;
            }
          if (totall>100 || typeof omr !== "object" || Array.isArray(omr)) {
                return "Invalid"
          }
          let result = omr.right - 0.5 * omr.wrong 
          return Math.round(result)
}

/*function signature/sample */
function gonoVote(array) {
          //write your code here
          if (!Array.isArray(array)) {
                return "Invalid"
          }
          let haVote = 0;
          let naVote = 0;

          for(let vote of array){
                if (vote === "ha") {
                    haVote++
                } 
                else if (vote === "na")
                    {
                    naVote++
                }
          }
          if (haVote === naVote) {
                return "equal"
          }
          if (haVote > naVote) {
                return true
          }
          else{
                return false
          }
          
}

/*function signature/sample */
function  analyzeText(str) {
          // You have to write your code here
          if (typeof str !== "string" || str.trim() === "") {
            return "Invalid"
          }
          const strArray = str.split(" ")
          let longwords = strArray[0]

          for(let strarr of strArray){
            if (strarr.length > longwords.length ) {
              longwords = strarr
            }
          }
          const token = str.split(" ").join("").length
          return { longwords:longwords, token: token }
}
