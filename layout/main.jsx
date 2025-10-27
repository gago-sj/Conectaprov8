import React from "react";
import Link from "next/link";
import ChatBot from "@/components/ChatBot";

export default function LayoutMain({ title, desc, children }) {
  return (
    <>
      <nav className="main-nav">
        <div className="main-nav-inner">
          <div className="brand">
            <span className="brand-logo">🔗</span>
            <span>ConectaPro</span>
            <span className="tag">beta</span>
          </div>

          <div className="menu">
            <Link href="/">Início</Link>
            <Link href="/Profissionais">Profissionais</Link>
            <Link href="/SolicitarOrcamento">Orçamento</Link>
            <Link href="/BuscarProjetos">Projetos</Link>
            <Link href="/Loja">Loja</Link>
            <Link href="/Dashboard">Dashboard</Link>
            <Link href="/Suporte">Suporte</Link>
          </div>
        </div>
      </nav>

      <main className="main-shell container">
        {title && <h1 className="page-title">{title}</h1>}
        {desc && <p className="page-desc">{desc}</p>}
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div>ConectaPro © {new Date().getFullYear()} • Todos os direitos reservados.</div>
          <div>Conectamos você ao profissional certo, com transparência e segurança.</div>
        </div>
      </footer>

      <ChatBot />
    </>
  );
}
