function main() {
  const qs = (s) => document.querySelector(s);

  const baseUrl = "file:///C:/Users/rhsha/Desktop/repo/3-peerjsTest/index.html";

  const yourPeerIdElement = qs(".your-peer-id");
  const shareUrlCard = qs(".share-url-card");
  const shareUrl = qs(".share-url");
  const connectedTo = qs(".connected-to");
  const recentMessage = qs(".recent-message");
  const sendMessage = qs(".send-message");
  const sendButton = qs(".send-button");

  let openConnection = null;

  // Create a peer
  const peer = new Peer();

  peer.on("open", (id) => {
    yourPeerIdElement.innerHTML = id;
    shareUrl.innerHTML = `${baseUrl}?pid=${id}`;
  });

  peer.on("connection", (conn) => {
    openConnection = conn;
    conn.on("data", (data) => {
      recentMessage.innerHTML = data;
    });
  });

  const pid = new URL(window.location.href).searchParams.get("pid");
  if (pid) {
    connect(pid);
    shareUrlCard.style.display = "none";
  }

  function connect(pid) {
    const conn = peer.connect(pid);
    conn.on("open", () => {
      console.log("open");
      openConnection = conn;
      connectedTo.innerHTML = conn.id;
      connectedTo.classList.remove("bg-gray-800");
      connectedTo.classList.add("bg-green-200");
    });
  }

  sendButton.addEventListener("click", (e) => {
    const msg = sendMessage.value;
    if (openConnection) openConnection.send(msg);
  });
}

main();
