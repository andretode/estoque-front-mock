import { apiService } from './api.js';
import { escapeHtml, formatCurrency } from './utils.js';

function initProductForm(containerId) {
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
        <a onclick="saveProduct()" class="btn btn--primary">Salvar</a>
        <button onclick="cancelEdit()" class="btn btn--danger">Cancelar</button>
        </div>
      </div>
    </main>`
}

function getProductDataFromForm() {
  const nome = document.getElementById('product-name').value;
  const preco = parseFloat(document.getElementById('product-price').value);
  const quantidade = parseInt(document.getElementById('product-stock').value, 10);
  return { nome, preco, quantidade };
}

async function saveProduct() {
  const productData = getProductDataFromForm();
  try {
    await apiService.post('/products', productData);
    alert('Produto criado com sucesso!');
    window.location.href = 'product.list.html';
  } catch (error) {
    alert('Erro ao criar o produto. Por favor, tente novamente.');
  }
}

function cancelEdit() {
  if (confirm('Tem certeza de que deseja cancelar a edição? As alterações não salvas serão perdidas.')) {
    window.location.href = 'product.list.html';
  }
}

window.saveProduct = saveProduct;
window.cancelEdit = cancelEdit;
window.initProductForm = initProductForm;
