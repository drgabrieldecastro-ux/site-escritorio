import React, { useState } from "react";

export default function LawFirmSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsLink = "https://wa.me/5561998618565";
  const email = "dr.gabrieldecastro@gmail.com";
  const phone = "(61) 99861-8565";
  const address = "Rua 01, Vicente Pires/DF";

  return (
    <div>
      <header style={{padding:"20px",background:"#000",color:"#fff"}}>
        <h2>Advocacia de Eficiência e Confiança</h2>
        <p>{phone} • {email}</p>
      </header>
      <main style={{padding:"20px"}}>
        <h1>Bem-vindo ao Escritório</h1>
        <p>Direito Previdenciário, Cível, Família, Trabalhista e Imobiliário.</p>
        <a href={whatsLink} target="_blank">WhatsApp</a>
      </main>
    </div>
  );
}