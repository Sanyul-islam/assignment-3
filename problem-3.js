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
const answer = finalScore(["Raj"])
console.log(answer);
