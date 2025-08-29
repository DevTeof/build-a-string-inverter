function reverseString(str) {
  const toArr = str.split("");
  const reversed = toArr.reverse();
  const finalOutput = reversed.join("");
  return finalOutput;
}

console.log(reverseString("hello"));
