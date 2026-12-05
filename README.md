# SOSAnimais – Site da ONG (v2 com JavaScript)

Site institucional da ONG SOSAnimais (resgate, castração e adoção de animais). Nesta versão (3ª nota de Introdução à Computação) o site estático ganhou interatividade com JavaScript e consumo de APIs.

## Estrutura

```
index.html        página única (sobre, projetos, doação, conversor, voluntário, mapa, contato)
style.css         estilos
js/main.js        botão voltar ao topo
js/doacao.js      doação + conversor de moeda
js/voluntario.js  validação do formulário + ViaCEP
js/mapa.js        mapa com Leaflet
imagens/          imagens
```

Nenhum script é inline: todo o JavaScript está na pasta `js/`.

## Funcionalidades

### 1. Conversor de doação (AwesomeAPI)
Na seção "Sua Doação pelo Mundo", o usuário digita um valor em reais (ou clica em um dos valores prontos da seção "Opções de Doação") e escolhe **Dólar** ou **Euro**. O JS busca a cotação atual na [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas) com `fetch`, divide o valor em reais pela cotação e mostra o resultado formatado na tela. Também mostra uma **calculadora de impacto** (estimativa fictícia de R$ 5,00 para alimentar um animal por um dia). Se a API falhar, uma mensagem de erro aparece.

### 2. Formulário "Seja um voluntário" (validação + ViaCEP)
- Validação **em tempo real** (evento `input`/`change`): nome, e-mail, telefone, CEP, endereço, senha (mínimo 8 caracteres, com letras e números), confirmação de senha, disponibilidade e termos.
- Os campos ficam verdes (válidos) ou vermelhos (inválidos) com mensagem de erro abaixo.
- Máscaras automáticas de telefone e CEP.
- Ao digitar um CEP completo, o JS consulta a [ViaCEP](https://viacep.com.br) e preenche rua, bairro, cidade e UF automaticamente.
- No envio, os campos são validados de novo; se tudo estiver certo, aparece uma mensagem de sucesso (não há servidor, nada é armazenado).

### 3. Mapa interativo (Leaflet.js)
Na seção "Onde Estamos", mostra a localização (fictícia, em Cajazeiras-PB) da ONG com um marcador e popup, usando [Leaflet](https://leafletjs.com) e mapas do OpenStreetMap.

### Outras interações
- Menu de navegação com âncoras para cada seção da página.
- Botão "voltar ao topo" que aparece ao rolar a página, com rolagem suave.
- Mensagens de sucesso/erro na doação mudando o HTML e a classe CSS dinamicamente.

## Como executar
Basta abrir `index.html` no navegador (é necessário internet para as APIs e o mapa).
