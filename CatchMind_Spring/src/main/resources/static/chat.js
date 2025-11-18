const chatBox = document.getElementById("chat");
const msgInput = document.getElementById("msg");
const chatSocket = new WebSocket("ws://192.168.45.76:8080/chat");


chatSocket.onopen = () => console.log("채팅 연결됨");
chatSocket.onerror = (e) => console.error("채팅 오류", e);

chatSocket.onmessage = (e) => {
  const msg = document.createElement("div");
  msg.textContent = e.data;
  chatBox.appendChild(msg);
};

function sendMessage() {
 
  const text = msgInput.value.trim();

	//공백이 입력되면 전송 방지
  if (text && chatSocket.readyState === WebSocket.OPEN) {
	console.log(text)

    chatSocket.send(text);
    msgInput.value = "";
  } else {
    console.error("WebSocket 연결되지 않음");
  }
}


msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
