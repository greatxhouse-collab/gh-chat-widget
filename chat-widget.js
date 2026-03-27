(function () {
  const config = window.GH_CHAT_WIDGET_CONFIG || {};

  const btn = document.createElement("button");
  btn.innerHTML = "💬";
  btn.style.position = "fixed";
  btn.style.bottom = "20px";
  btn.style.right = "20px";
  btn.style.width = "60px";
  btn.style.height = "60px";
  btn.style.borderRadius = "50%";
  btn.style.background = "#f09e3a";
  btn.style.color = "#fff";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.zIndex = "999999";

  document.body.appendChild(btn);

  const chat = document.createElement("div");
  chat.style.position = "fixed";
  chat.style.bottom = "90px";
  chat.style.right = "20px";
  chat.style.width = "340px";
  chat.style.background = "#fff";
  chat.style.borderRadius = "12px";
  chat.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
  chat.style.display = "none";
  chat.style.padding = "16px";
  chat.style.fontFamily = "Arial";

  chat.innerHTML = `
    <h3 style="margin:0 0 10px;">Chat With The Great House</h3>
    <p style="font-size:13px;">Select your service:</p>

    <select style="width:100%;margin-bottom:10px;padding:8px;">
      ${(config.services || []).map(s => `<option>${s}</option>`).join("")}
    </select>

    <input placeholder="Your Name" style="width:100%;margin-bottom:8px;padding:8px;" />
    <input placeholder="Phone Number" style="width:100%;margin-bottom:8px;padding:8px;" />
    <textarea placeholder="Your Message" style="width:100%;margin-bottom:8px;padding:8px;"></textarea>

    <button style="width:100%;padding:10px;background:#f09e3a;color:#fff;border:none;">
      Send Message
    </button>

    <p style="font-size:12px;margin-top:10px;">
      📞 ${config.phone || ""}<br/>
      ✉️ ${config.email || ""}
    </p>
  `;

  document.body.appendChild(chat);

  btn.onclick = () => {
    chat.style.display = chat.style.display === "none" ? "block" : "none";
  };
})();
