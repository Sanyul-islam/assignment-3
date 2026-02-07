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

const result = validOtp(["ph-10985"]);
console.log(result);
