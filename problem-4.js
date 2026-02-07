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


const answer = gonoVote(12345)
console.log(answer);