// scripts.js - máscaras simples e validação extra

document.addEventListener('DOMContentLoaded', function () {
  // preencher ano no footer
  const anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  // máscaras
  const cpfInput = document.getElementById('cpf');
  const telInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');

  function setCursorToEnd(el){
    const val = el.value;
    el.focus();
    el.setSelectionRange(val.length, val.length);
  }

  if (cpfInput){
    cpfInput.addEventListener('input', function(e){
      let v = e.target.value.replace(/\D/g,'').slice(0,11);
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
      e.target.value = v;
    });
  }

  if (telInput){
    telInput.addEventListener('input', function(e){
      let v = e.target.value.replace(/\D/g,'').slice(0,11);
      if (v.length > 10){
        v = v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3');
      } else {
        v = v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3');
      }
      e.target.value = v;
    });
  }

  if (cepInput){
    cepInput.addEventListener('input', function(e){
      let v = e.target.value.replace(/\D/g,'').slice(0,8);
      v = v.replace(/(\d{5})(\d{1,3})/,'$1-$2');
      e.target.value = v;
    });
  }

  // Validação do formulário (após o submit, para mostrar mensagens customizadas simples)
  const form = document.getElementById('formCadastro');
  if (form){
    form.addEventListener('submit', function(e){
      if (!form.checkValidity()){
        e.preventDefault();
        // percorre e foca no primeiro campo inválido
        const primeiro = form.querySelector(':invalid');
        primeiro.focus();
        alert('Por favor, preencha corretamente os campos obrigatórios.');
      } else {
        e.preventDefault(); // remover se for enviar de verdade
        // aqui você faria o envio (fetch / ajax) — por agora mostramos confirmação
        alert('Cadastro enviado com sucesso! Obrigado por ajudar o Futuro Seguro.');
        form.reset();
      }
    });
  }
});
1