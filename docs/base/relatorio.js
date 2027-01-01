/* Página de um relatório de BI: abre o Power BI só quando a pessoa pede e leva a câmera pela visita guiada.
   Cada parada da visita é um <li> com:
     data-foto="media"                 qual foto da .camera aparece
     data-area="x,y,largura,altura"    o pedaço do relatório que precisa caber, na escala de 1600 × 900
     data-pe="x,y,largura,altura"      o mesmo para tela em pé, quando o pedaço é outro
     data-anel="x,y,largura,altura"    onde clicar no relatório de verdade (opcional) */
(() => {
  const marca = document.getElementById("marca"); if (marca) marca.innerHTML = Blocos.marca();
  const estreita = matchMedia("(max-width: 60rem)");

  // ao vivo: no celular o relatório fica pequeno demais dentro da página, então o link abre em outra aba
  const moldura = document.querySelector(".moldura"), abrir = moldura?.querySelector(".botao");
  const rotulo = abrir?.querySelector("span"), dizer = () => { if (!moldura.classList.contains("abrindo")) rotulo.textContent = estreita.matches ? "Abrir em tela cheia" : "Abrir o relatório aqui"; };
  if (moldura) {
    dizer(); estreita.addEventListener("change", dizer);
    abrir.addEventListener("click", (e) => {
      if (estreita.matches || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); if (moldura.classList.contains("abrindo")) return;
      const quadro = Object.assign(document.createElement("iframe"), { src: abrir.href, title: moldura.dataset.titulo, allowFullscreen: true });
      // o Power BI não avisa quando termina de desenhar; a foto fica na frente mais um pouco para a troca não mostrar gráfico pela metade
      quadro.addEventListener("load", () => setTimeout(() => { moldura.classList.replace("abrindo", "aberta"); quadro.focus({ preventScroll: true }); }, 3500), { once: true });
      moldura.classList.add("abrindo"); rotulo.textContent = "Abrindo no Power BI…"; moldura.append(quadro);
    });
    // o botão do alto da página já abre o relatório
    document.querySelectorAll("[data-abrir]").forEach((b) => b.addEventListener("click", () => { if (!estreita.matches) abrir.click(); }));
  }

  // a seta entre as duas figuras dos bastidores
  const par = document.querySelector(".lado-a-lado");
  if (par && typeof Trilhos !== "undefined") {
    let seta; const ligar = () => { seta?.soltar(); const [a, b] = par.querySelectorAll("figure"); seta = Trilhos(par.querySelector(".trilhos"), [{ id: "a", de: [a, estreita.matches ? "baixo" : "direita", .5], para: [b, estreita.matches ? "cima" : "esquerda", .5] }]); };
    ligar(); estreita.addEventListener("change", ligar);
  }

  // visita guiada
  const mirante = document.querySelector(".mirante"); if (!mirante) return;
  const camera = mirante.querySelector(".camera"), anel = mirante.querySelector(".anel"), paradas = [...document.querySelectorAll(".paradas li")];
  const fotos = Object.fromEntries([...camera.querySelectorAll("img")].map((i) => [i.dataset.foto, i])), nums = (t) => t.split(",").map(Number);
  let atual = -1;
  function mirar(li) {
    const [x, y, l, a] = nums(estreita.matches && li.dataset.pe || li.dataset.area), L = mirante.clientWidth, A = mirante.clientHeight;
    const z = Math.min(L / l, A / a), prende = (meio, tela, total) => total * z <= tela ? (tela - total * z) / 2 : Math.min(0, Math.max(tela - total * z, tela / 2 - meio * z));
    camera.style.transform = `translate(${prende(x + l / 2, L, 1600).toFixed(1)}px, ${prende(y + a / 2, A, 900).toFixed(1)}px) scale(${z.toFixed(4)})`;
    camera.style.setProperty("--zoom", z.toFixed(4));
  }
  async function parar(n) {
    if (n === atual) return; atual = n;
    const li = paradas[n], foto = fotos[li.dataset.foto];
    paradas.forEach((p, i) => p.classList.toggle("agora", i === n));
    anel.classList.remove("visto"); mirar(li);
    await foto.decode().catch(() => {}); if (n !== atual) return;
    const velha = camera.querySelector("img.agora");
    if (velha !== foto) { Object.values(fotos).forEach((f) => f.classList.toggle("antes", f === velha)); velha?.classList.remove("agora"); foto.classList.add("agora"); }
    if (li.dataset.anel) { const [x, y, l, a] = nums(li.dataset.anel); Object.assign(anel.style, { left: x + "px", top: y + "px", width: l + "px", height: a + "px" }); anel.classList.add("visto"); }
    const proxima = fotos[paradas[n + 1]?.dataset.foto]; proxima?.decode().catch(() => {});
  }
  // vale a parada que está passando pela linha de leitura: o meio da tela, ou logo abaixo da foto no celular
  let pedido = 0;
  const qual = () => { pedido = 0; const linha = estreita.matches ? mirante.getBoundingClientRect().bottom + innerHeight * .2 : innerHeight / 2; let n = 0; paradas.forEach((p, i) => { if (p.getBoundingClientRect().top <= linha) n = i; }); parar(n); };
  addEventListener("scroll", () => { pedido ||= requestAnimationFrame(qual); }, { passive: true });
  new ResizeObserver(() => { mirante.classList.remove("pronta"); if (atual >= 0) mirar(paradas[atual]); requestAnimationFrame(() => mirante.classList.add("pronta")); }).observe(mirante);
  // as fotos da visita só descem quando a pessoa chega perto
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); Object.values(fotos).forEach((f) => { f.loading = "eager"; }); } }, { rootMargin: "900px" }).observe(mirante);
  qual();
})();
