
import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Profissionais" desc="Veja especialistas avaliados pela comunidade e escolha quem combina com seu projeto.">
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">Demo de conteúdo</div>
          <p style={color:"#fff",fontSize:".875rem",lineHeight:"1.25rem"}>
            Esta página foi reconstruída automaticamente a partir de
            capturas de tela. Revise o conteúdo específico do seu app
            original e substitua aqui.
          </p>
        </div>

        <div className="card">
          <div className="card-header">Próximos passos</div>
          <ul style={margin:0,paddingLeft:"1rem",color:"#fff",fontSize:".875rem",lineHeight:"1.25rem"}>
            <li>Conectar backend / API Base44</li>
            <li>Validar rotas e hooks</li>
            <li>Publicar no Vercel</li>
          </ul>
        </div>
      </div>

      <div style={marginTop:"2rem"}>
        <Categorias />
      </div>
    </LayoutMain>
  );
}
