let count = 0;
const maxOtps = 8;

const timer = setInterval(() => {
  count++;

  const otp = Math.floor(100000 + Math.random() * 900000);
  console.log(`OTP ${count}: ${otp}`);

  if (count >= maxOtps) {
    clearInterval(timer);
    console.log("Stopped after generating 8 OTPs.");
  }
}, 1000);