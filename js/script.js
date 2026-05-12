const btnTranslate = document.getElementById("btn-translate");
const textInput = document.getElementById("textInput");
const textOutput = document.getElementById("textOutput");
const textStatus = document.getElementById("textStatus");

const fromLanguage = document.getElementById("fromLanguage")
const toLanguage = document.getElementById("toLanguage");

const copyBtnLeft = document.getElementById("copy-btn-left");
const copyBtnRight = document.getElementById("copy-btn-right");

const clearBtnLeft = document.getElementById("clear-btn-left");
const clearBtnRight = document.getElementById("clear-btn-right");

const pasteBtn = document.getElementById("paste-btn");

async function askAI(prompt) {
  
  textStatus.value = "Translating Word...";

  const response = await fetch('http://127.0.0.1:11434/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'translategemma:12b', // 12b or 4b parameter for quality or speed
      messages: [{ role: 'user', content: prompt }],
      stream: false, // enable later for upgrade of realtime chat, also run `ollama serve` in cmd
    }),
  })

  if (!response.ok) {
    textStatus.value = `HTTP ${response.status}`;
    throw new Error(`HTTP ${response.status}`)
  }
  

  const data = await response.json()
  // return data.message.content;

  textOutput.value = data.message.content;
  textStatus.value = "Translation Completed";
  btnTranslate.disabled = false;
}


async function translate(SOURCE_LANG, SOURCE_CODE , TARGET_LANG, TARGET_CODE, TEXT) {

  btnTranslate.disabled = true;

  await askAI(
  `You are a professional ${SOURCE_LANG} (${SOURCE_CODE}) to ${TARGET_LANG} (${TARGET_CODE}) translator.
  Your goal is to accurately convey the meaning and nuances of the original ${SOURCE_LANG} text
  while adhering to ${TARGET_LANG} grammar, vocabulary, and cultural sensitivities.
  Produce only the ${TARGET_LANG} translation, without any additional explanations or commentary.
  Please translate the following ${SOURCE_LANG} text into ${TARGET_LANG}:


  ${TEXT}`
  );
}

function CopyText(button) {
  if(button === "left") {
    const copyText = textInput.value;

    navigator.clipboard.writeText(copyText).then(() => {
      
    }).catch(err => {
      console.error('failed to copy text:' + err);
    });

  }else if(button === "right") {
    const copyText = textOutput.value;

    navigator.clipboard.writeText(copyText).then(() => {
      
    }).catch(err => {
      console.error('failed to copy text:' + err);
    });
  }
}


document.addEventListener("DOMContentLoaded" , (event) => {

  btnTranslate.addEventListener("click", async (event) => {
    let text1 = fromLanguage.value;
    let words1 = text1.split(" ");

    let text2 = toLanguage.value;
    let words2 = text2.split(" ");

    if(words1[0] === words2[0]) {
      alert("Both selected language must be different to Proceed");
      return;
    }

    if(textInput.value.length === 0) {
      alert("Input Is Empty");
      return;
    }
    
    await translate(words1[0], words1[1], words2[0], words2[1], textInput.value);
  });

  copyBtnLeft.addEventListener("click", (event) => {
    CopyText("left");
  });

  copyBtnRight.addEventListener("click", (event) => {
    CopyText("right");
  });

  clearBtnLeft.addEventListener("click", (event) => {
    textInput.value = "";
  });

  clearBtnRight.addEventListener("click", (event) => {
    textOutput.value = "";
  });

  pasteBtn.addEventListener("click", async (event) => {
    const text = await navigator.clipboard.readText();

    textInput.value = text;
  });
});