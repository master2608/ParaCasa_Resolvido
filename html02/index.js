

function entrada() {
         var nome = document.getElementById('nome').value;
         var ano = document.getElementById('ano').value;
         var id = (2025 - ano)
         var div = document.getElementById('resultado');
         if (id >= 18) {
             div.innerHTML = nome + ", Entrada Liberada";
             div.style.color = "green";
         }
         else {
             div.innerHTML = nome + ", Entrada nao liberada";
             div.style.color = "red";
         }
}

// O MÉTODO DARIA ERRADO NA VIDA REAL POIS NA PORTA DO BAR NINGUEM FALA A IDADE, E SIM MOSTRA O DOCUMENTO DE IDENTIDADE COM A DATA DE NASCIMENTO
