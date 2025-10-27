import React, { useState } from "react";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    {
      from: "bot",
      text:
        "Olá 👋 Sou o assistente ConectaPro. Posso ajudar você a encontrar um profissional, abrir um orçamento ou tirar dúvidas rápidas."
    }
  ]);
  const [input, setInput] = useState("");

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const userText = input.trim();

    const reply =
      'Recebi sua mensagem: "' +
      userText +
      '" 🚀 Vamos evoluir isso juntos no próximo passo dentro da plataforma.';

    setMsgs((m) => [
      ...m,
      { from: "user", text: userText },
      { from: "bot", text: reply }
    ]);
    setInput("");
  }

  return (
    <div
      style={{
        position: "fixed",
        right: "1rem",
        bottom: "1rem",
        zIndex: 9999,
        maxWidth: open ? "320px" : "auto",
        width: open ? "320px" : "auto",
        fontSize: ".875rem",
        lineHeight: "1.25rem",
        color: "#fff",
        fontFamily:
          'system-ui,-apple-system,BlinkMacSystemFont,"Inter","Roboto",sans-serif'
      }}
    >
      {open && (
        <div
          style={{
            backgroundColor: "#1a1c1f",
            border: "1px solid #2a2d31",
            borderRadius: "1rem",
            boxShadow: "0 20px 60px rgba(0,0,0,.8)",
            width: "320px",
            height: "360px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              padding: "0.75rem 1rem",
              borderBottom: "1px solid #2a2d31",
              fontWeight: 600,
              fontSize: ".875rem",
              lineHeight: "1.25rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background:
                "linear-gradient(90deg,#4f46e5 0%,#6366f1 50%,#8b5cf6 100%)"
            }}
          >
            <span>ConectaPro • Assistente</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                appearance: "none",
                background: "transparent",
                border: 0,
                color: "#fff",
                fontSize: "1rem",
                lineHeight: 1,
                cursor: "pointer"
              }}
            >
              ✕
            </button>
          </div>

          <div
            style={{
              flex: 1,
              padding: "1rem",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem"
            }}
          >
            {msgs.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                  backgroundColor:
                    m.from === "user" ? "#4f46e5" : "rgba(31,41,55,.6)",
                  border:
                    m.from === "user"
                      ? "1px solid #4f46e5"
                      : "1px solid rgba(55,65,81,.6)",
                  borderRadius: ".75rem",
                  fontSize: ".75rem",
                  lineHeight: "1rem",
                  padding: ".5rem .75rem",
                  maxWidth: "85%",
                  whiteSpace: "pre-wrap"
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            style={{
              borderTop: "1px solid #2a2d31",
              padding: ".75rem 1rem",
              display: "flex",
              gap: ".5rem"
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Descreve o serviço que você precisa…"
              style={{
                flex: 1,
                backgroundColor: "#0f0f10",
                border: "1px solid #2a2d31",
                borderRadius: ".5rem",
                color: "#fff",
                fontSize: ".75rem",
                lineHeight: "1rem",
                padding: ".5rem .75rem"
              }}
            />
            <button
              style={{
                background:
                  "linear-gradient(90deg,#4f46e5 0%,#6366f1 50%,#8b5cf6 100%)",
                border: 0,
                borderRadius: ".5rem",
                color: "#fff",
                fontSize: ".75rem",
                lineHeight: "1rem",
                fontWeight: 600,
                padding: ".5rem .75rem",
                cursor: "pointer",
                boxShadow: "0 20px 60px rgba(0,0,0,.8)"
              }}
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          style={{
            background:
              "linear-gradient(90deg,#4f46e5 0%,#6366f1 50%,#8b5cf6 100%)",
            border: 0,
            borderRadius: "9999px",
            color: "#fff",
            fontSize: ".75rem",
            lineHeight: "1rem",
            fontWeight: 600,
            padding: ".5rem .75rem",
            cursor: "pointer",
            boxShadow: "0 20px 60px rgba(0,0,0,.8)"
          }}
          onClick={() => setOpen(true)}
        >
          💬 Falar com especialista
        </button>
      )}
    </div>
  );
}
