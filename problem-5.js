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

const answer = analyzeText("")
console.log(answer);
