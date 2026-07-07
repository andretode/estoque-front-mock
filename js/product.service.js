import { apiService } from './api.js';
import { escapeHtml, formatCurrency } from './utils.js';

export const ProductService = {
  renderProducts(products, containerElement) {
    if (!Array.isArray(products) || products.length === 0) {
      containerElement.innerHTML = '<p class="lots-grid__empty">Nenhum produto disponível no momento.</p>';
      return;
    }

    containerElement.innerHTML = ''; // Limpa o conteúdo existente antes de renderizar os produtos
    products.forEach(product => {
      containerElement.innerHTML += `
        <div class="card">
          <div class="card__title">#${escapeHtml(product.id)} - ${escapeHtml(product.nome)}</div>
          <div><label>Preço:</label> ${formatCurrency(product.preco)}</div>
          <div><label>Estoque:</label> ${escapeHtml(product.quantidade)}</div>
          <div class="btn-container--right">
            <a href="product.edit.html?id=${escapeHtml(product.id)}" class="btn btn--outline btn--sm">Editar</a>
            <a href="#" class="btn btn--outline-danger btn--sm" onclick="ProductService.deleteProduct('${escapeHtml(product.id)}')">Excluir</a>
          </div>
        </div>`
    });
  },

  async loadProducts(containerId) {
    const containerElement = document.getElementById(containerId);
    if (!containerElement) {
      console.error(`Elemento com ID "${containerId}" não encontrado.`);
      return;
    }

    try {
      const products = await apiService.get("/products");
      this.renderProducts(products, containerElement);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
    }
  },

  async deleteProduct(productId) {
    alert('Implementar a função de exclusão de produto com ID: ' + productId);
    //implemetar o codigo
  },

  initProductForm(containerId) {
    const containerElement = document.getElementById(containerId);
    if (!containerElement) {
      console.error(`Elemento com ID "${containerId}" não encontrado.`);
      return;
    }

    containerElement.innerHTML += `
      <main class="container">
        <div class="card">
          <div>
              <label>Nome</label><br>
              <input type="text" id="product-name">
          </div>
          <div>
              <label>Preço</label><br>
              <input type="number" id="product-price" step="0.01" min="0">
          </div>
          <div>
              <label>Estoque</label><br>
              <input type="number" id="product-stock" min="0">
          </div>
          <div>
          <a onclick="ProductService.saveProduct()" class="btn btn--primary">Salvar</a>
          <button onclick="ProductService.cancelEdit()" class="btn btn--danger">Cancelar</button>
          </div>
        </div>
      </main>`
  },

  renderProduct(product, containerElement) {
    containerElement.innerHTML += `
      <main class="container">
        <div class="card">
          <div class="card__title">
            Código #${escapeHtml(product.id)}
            <input type="hidden" id="product-id" value="${escapeHtml(product.id)}">
          </div>
          <div>
              <label>Nome</label><br>
              <input type="text" id="product-name" value="${escapeHtml(product.nome)}">
          </div>
          <div>
              <label>Preço</label><br>
              <input type="number" id="product-price" step="0.01" min="0" value="${escapeHtml(product.preco)}">
          </div>
          <div>
              <label>Estoque</label><br>
              <input type="number" id="product-stock" min="0" value="${escapeHtml(product.quantidade)}">
          </div>
          <div>
          <a onclick="ProductService.saveProduct()" class="btn btn--primary">Salvar</a>
          <button onclick="ProductService.cancelEdit()" class="btn btn--danger">Cancelar</button>
          </div>
        </div>
      </main>`
  },

  async loadProduct(id, containerId) {
    const containerElement = document.getElementById(containerId);
    if (!containerElement) {
      console.error(`Elemento com ID "${containerId}" não encontrado.`);
      return;
    }

    try {
      const product = await apiService.get(`/products/${id}`);
      this.renderProduct(product, containerElement);
    } catch (error) {
      containerElement.innerHTML = `
      <main class="container">
        <h3 class="error-state">Produto não encontrado.</h3>
      </main>`;
    }
  },

  getProductDataFromForm() {
    const id = document.getElementById('product-id')?.value;
    const nome = document.getElementById('product-name').value;
    const preco = parseFloat(document.getElementById('product-price').value);
    const quantidade = parseInt(document.getElementById('product-stock').value, 10);
    return { id, nome, preco, quantidade };
  },

  async saveProduct() {
    const productData = this.getProductDataFromForm();
    try {
      if(productData.id){
        await apiService.put(`/products/${productData.id}`, productData);
      } else {
        const { id, ...productDataSemId } = productData;
        await apiService.post('/products', productDataSemId);
      }
      alert('Produto salvo com sucesso!');
      window.location.href = 'product.list.html';
    } catch (error) {
      alert('Erro ao salvar o produto. Por favor, tente novamente.');
    }
  },

  cancelEdit() {
    if (confirm('Tem certeza de que deseja cancelar a edição? As alterações não salvas serão perdidas.')) {
      window.location.href = 'product.list.html';
    }
  }
};

window.ProductService = ProductService;