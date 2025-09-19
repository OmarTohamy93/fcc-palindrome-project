// intitializing the UI componanents
const checkBtn = document.getElementById("check-btn");
const textInput = document.getElementById("text-input");
const result = document.getElementById("result");

// APP logic

/**
 * your input field must contain data before checking it if not ==> alert pop with message [Please input a value!].
 * you'll need to remove all non-alphneumeric charachters [punctuation, spaces, symbols].
 * you must turn everything into the same case [upper or lower case].
 */

//   console.log(userValue);
checkBtn.addEventListener("click", () => {
  const userText = textInput.value;
  checkUserInputForPalindrome(userText);
  clearInput();
});

function removePunctuation(text) {
  // This regex matches any character that is NOT a word character (alphanumeric + underscore)
  // and NOT a whitespace character. The 'g' flag ensures all occurrences are replaced.
  return text.replace(/[^a-zA-Z0-9\s]/g, "");
}

function removeSpacesAndCase(text) {
  // remove white spaces from the text
  //  remove the different case of letters in the same word
  return text.toLowerCase().split(" ").join("");
}
function clearInput() {
  // clear the textinput field to be able to get new input from the user
  textInput.value = "";
}

function isTextPalindrome(text) {
  const refinedText = removeSpacesAndCase(removePunctuation(text));
  const reversedText = removeSpacesAndCase(removePunctuation(text))
    .split("")
    .reverse()
    .join("");
  if (reversedText === refinedText) {
    return true;
  } else {
    return false;
  }
  // should return true if palindrome or false if the opposite
}

function checkUserInputForPalindrome(text) {
  if (text !== "") {
    result.style.display = "block";
    if (isTextPalindrome(text)) {
      result.textContent = `${text} is a palindrome`;
    } else {
      result.textContent = `${text} is not a palindrome`;
    }
  } else {
    alert("Please input a value");
  }
}
