import React from "react";

export const categoriasServico = [
  {
    titulo: "Construção e Reforma",
    itens: [
      "Pedreiro / Alvenaria",
      "Pintura residencial",
      "Gesso / Drywall",
      "Instalação de piso e revestimento",
      "Projeto e execução de obra"
    ]
  },
  {
    titulo: "Elétrica e Hidráulica",
    itens: [
      "Eletricista residencial",
      "Quadro de distribuição",
      "Instalação de chuveiro / aquecedor",
      "Encanador / vazamentos",
      "Desentupimento"
    ]
  },
  {
    titulo: "Climatização e Energia",
    itens: [
      "Instalação de Ar-Condicionado",
      "Manutenção de Ar-Condicionado",
      "Placa Solar / Energia Fotovoltaica"
    ]
  },
  {
    titulo: "Consultoria e Tecnologia",
    itens: [
      "Automação comercial",
      "Consultoria de marketing",
      "Gestão de redes sociais",
      "Criação de site / Landing page",
      "Treinamento e capacitação"
    ]
  }
];

export default function Categorias() {
  return (
    <section>
      <h2 className="section-title">Categorias em destaque</h2>
      <p className="section-sub">
        Escolha o tipo de serviço que você precisa e receba orçamentos rápidos
        de profissionais verificados.
      </p>

      <div className="grid grid-2">
        {categoriasServico.map((cat, idx) => (
          <div className="card" key={idx}>
            <div className="card-header">{cat.titulo}</div>
            <ul style={{ margin: 0, paddingLeft: "1rem", color: "#fff", fontSize: ".875rem", lineHeight: "1.25rem" }}>
              {cat.itens.map((item, i) => (
                <li key={i} style={{ marginBottom: ".25rem" }}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
