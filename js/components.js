// Web Components compartidos: encabezado y pie de página del banco
// Definen elementos HTML personalizados (<bank-header>, <bank-footer>) reutilizables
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


class BankFooter extends HTMLElement {
  // Pie de página simple con año dinámico
  connectedCallback() {
    this.innerHTML = `
      <p>&#169; ${new Date().getFullYear()} Acme Bank &mdash; Todos los derechos reservados.</p>
    `;
  }
}
customElements.define('bank-footer', BankFooter);
