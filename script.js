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
    console.log("peer.on('open')");
    yourPeerIdElement.innerHTML = id;
    shareUrl.innerHTML = `${baseUrl}?pid=${id}`;

    const pid = new URL(window.location.href).searchParams.get("pid");
    if (pid) {
      console.log(`pid: ${pid}`);
      shareUrlCard.style.display = "none";
      const conn = peer.connect(pid);
      conn.on("open", () => {
        console.log("conn.on('open')");
        openConnection = conn;
        connectedTo.innerHTML = conn.peer;
        // connectedTo.classList.remove("bg-gray-800");
        // connectedTo.classList.add("bg-green-200");
      });
      conn.on("data", (data) => {
        recentMessage.innerHTML = data;
      });
      peer.on("error", function (err) {
        console.log(err);
      });
    }
  });

  peer.on("connection", (conn) => {
    console.log("peer.on('connection')");
    openConnection = conn;
    connectedTo.innerHTML = conn.peer;
    conn.on("data", (data) => {
      recentMessage.innerHTML = data;
    });
  });

  sendButton.addEventListener("click", (e) => {
    const msg = sendMessage.value;
    if (openConnection) openConnection.send(msg);
    sendMessage.value = "";
  });
}

main();
