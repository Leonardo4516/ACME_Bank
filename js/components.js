// Web Components compartidos: encabezado del banco
// Definen elementos HTML personalizados (<bank-header>) reutilizables
// en todas las páginas sin repetir markup ni estilos.

class BankHeader extends HTMLElement {
  // connectedCallback se ejecuta cuando el elemento se inserta en el DOM
  connectedCallback() {
    this.innerHTML = `
      <div class="bank-logo">&#127974; ACME <span>BANK</span></div>
    `;
  }
}
customElements.define('bank-header', BankHeader);

