const firebaseConfig = {
  apiKey: "AIzaSyCN5lVkZimIaD7EOYrWts2erunT8kwO62g",
  authDomain: "tree-b193e.firebaseapp.com",
  databaseURL: "https://tree-b193e-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tree-b193e",
  storageBucket: "tree-b193e.firebasestorage.app",
  messagingSenderId: "1034118142933",
  appId: "1:1034118142933:web:6702b117a07c6b6d71bb5c"
};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts")

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

Function showGift(gift) {
    const image  = document.createElement("img")
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x ="%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function() {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from" + "gift.name";
        readBox.showModal();
    });
}