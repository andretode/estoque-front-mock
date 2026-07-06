var produtos = JSON.parse(localStorage.getItem("produtos")) || [{
  id: 1,
  nome: "Produto 1",
  preco: 10.99,
  quantidade: 5
},
{
  id: 2,
  nome: "Produto 2",
  preco: 15.49,
  quantidade: 3
},
{
  id: 3,
  nome: "Produto 3",
  preco: 7.99,
  quantidade: 10
}];

// Salva no localStorage sempre que produtos mudar
function salvarProdutos() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

class ApiService {
  async get(endpoint) {
    if(endpoint === "/products") {
      return produtos;
    } else {
      const id = parseInt(endpoint.split("/").pop());
      const produto = produtos.find(p => p.id == id);
      console.log(`Buscando produto com ID: ${id}`, produto, produtos);
      if (produto) {
        return produto;
      }
    }
  }

  async post(endpoint, body = null) {
    if(endpoint === "/products") {
      const newProduct = {
        id: produtos.length + 1,
        ...body
      };
      produtos.push(newProduct);
      salvarProdutos();
      return newProduct;
    }
  }

  async put(endpoint, body = null, options = {}) {
    if(endpoint.startsWith("/products/")) {
      const id = parseInt(endpoint.split("/").pop());
      const index = produtos.findIndex(p => p.id == id);
      if (index !== -1) {
        produtos[index] = { ...produtos[index], ...body };
        salvarProdutos();
        return produtos[index];
      }
    }
  }

  async delete(endpoint, options = {}) {
    if(endpoint.startsWith("/products/")) {
      const id = parseInt(endpoint.split("/").pop());
      const index = produtos.findIndex(p => p.id == id);
      if (index !== -1) {
        produtos.splice(index, 1)[0];
        salvarProdutos();
        return { message: `Produto com ID ${id} excluído com sucesso.` };
      }
    }
  }
}

const apiService = new ApiService();
export { apiService };