const chat = document.getElementById("chat");
const username = document.getElementById("username");
const pesan = document.getElementById("pesan");
const kirim = document.getElementById("kirim");
const baseUrl = "http://localhost/ajax";

function readChat() {
  fetch(`${baseUrl}/fetch.php`)
    .then((res) => res.text())
    .then((res) => {
      chat.value = res;
    });
  setTimeout(readChat, 1000);
}

readChat();

kirim.addEventListener("click", () => {
  const text = `${username.value}: ${pesan.value}`;
  fetch(`${baseUrl}/send.php`, {
    method: "post",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: `pesan=${encodeURIComponent(text)}`,
  });
  pesan.value = "";
});
