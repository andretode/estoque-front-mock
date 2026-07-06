/**
 * Utilitários genéricos para o projeto
 */

// Impede ataques XSS ao renderizar strings vindas da API
export const escapeHtml = (str) => {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
};

// Formata valores numéricos para moeda brasileira
export const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value || 0);
};

// Formata datas ISO para o padrão brasileiro
export const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Intl.DateTimeFormat('pt-BR').format(new Date(dateString));
};

// Abrevia textos longos (ex: descrições de lotes)
export const truncateText = (text, limit = 100) => {
    if (text.length <= limit) return text;
    return text.slice(0, limit) + '...';
};

export const documentReady = (callback) => {
    document.addEventListener('DOMContentLoaded', callback);
};

export const getQueryParam = (param) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

window.documentReady = documentReady;
window.getQueryParam = getQueryParam;
