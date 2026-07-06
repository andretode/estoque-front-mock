import { apiService } from './api.js';
import { escapeHtml, formatCurrency } from './utils.js';

function renderProduct(product, containerElement) {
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
        <a onclick="saveProduct()" class="btn btn--primary">Salvar</a>
        <button onclick="cancelEdit()" class="btn btn--danger">Cancelar</button>
        </div>
      </div>
    </main>`
}

async function loadProduct(id, containerId) {
  const containerElement = document.getElementById(containerId);
  if (!containerElement) {
    console.error(`Elemento com ID "${containerId}" não encontrado.`);
    return;
  }

  try {
    const product = await apiService.get(`/products/${id}`);
    renderProduct(product, containerElement);
  } catch (error) {
    containerElement.innerHTML = `
    <main class="container">
      <h3 class="error-state">Produto não encontrado.</h3>
    </main>`;
  }
}

function getProductDataFromForm() {
  const id = document.getElementById('product-id').value;
  const nome = document.getElementById('product-name').value;
  const preco = parseFloat(document.getElementById('product-price').value);
  const quantidade = parseInt(document.getElementById('product-stock').value, 10);
  return { id, nome, preco, quantidade };
}

async function saveProduct() {
  const productData = getProductDataFromForm();
  try {
    await apiService.put(`/products/${productData.id}`, productData);
    alert('Produto atualizado com sucesso!');
    window.location.href = 'product.list.html';
  } catch (error) {
    alert('Erro ao atualizar o produto. Por favor, tente novamente.');
  }
}

function cancelEdit() {
  if (confirm('Tem certeza de que deseja cancelar a edição? As alterações não salvas serão perdidas.')) {
    window.location.href = 'product.list.html';
  }
}

window.saveProduct = saveProduct;
window.loadProduct = loadProduct;
window.cancelEdit = cancelEdit;
