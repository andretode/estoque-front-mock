import { apiService } from './api.js';
import { escapeHtml, formatCurrency } from './utils.js';

function renderProducts(products, containerElement) {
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
          <a href="#" class="btn btn--outline-danger btn--sm" onclick="deleteProduct('${escapeHtml(product.id)}')">Excluir</a>
        </div>
      </div>`
  });
}

async function loadProducts(containerId) {
  const containerElement = document.getElementById(containerId);
  if (!containerElement) {
    console.error(`Elemento com ID "${containerId}" não encontrado.`);
    return;
  }

  try {
    const products = await apiService.get("/products");
    renderProducts(products, containerElement);
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
  }
}

async function deleteProduct(productId) {
  try {
    await apiService.delete(`/products/${productId}`);
    alert('Produto excluído com sucesso!');
    loadProducts('products-grid'); // Recarrega a lista de produtos após a exclusão
  } catch (error) {
    console.error('Erro ao excluir produto:', error);
    alert('Falha ao excluir o produto. Por favor, tente novamente.');
  }
}

window.loadProducts = loadProducts;
window.deleteProduct = deleteProduct;
