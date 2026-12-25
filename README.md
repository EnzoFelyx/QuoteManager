# Quote Manager

App de orçamentos em React Native: monte a lista de serviços, aplique desconto, acompanhe o status e envie ao cliente como imagem.

**Português** · [English](README.en.md)

[Vídeo](https://youtu.be/8I1GBpph6jo)

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?logo=reacthookform&logoColor=white)

| Orçamentos | Detalhe | Filtros |
|:---:|:---:|:---:|
| <img src="docs/screenshots/orcamentos.png" width="230" alt="Lista de orçamentos com cliente, valor e status"> | <img src="docs/screenshots/detalhe.png" width="230" alt="Orçamento com serviços, desconto e botão de compartilhar"> | <img src="docs/screenshots/filtros.png" width="230" alt="Filtros por status e ordenação por data ou valor"> |

> **Situação:** projeto de estudo concluído, feito a partir de um projeto da Rocketseat. As imagens são do app aberto no navegador, com os dados de exemplo que vêm nele.

## O que faz

- **Orçamento completo:** título, cliente e vários serviços, cada um com preço e quantidade.
- **Desconto em porcentagem:** o total é recalculado enquanto você digita.
- **Status:** rascunho, enviado, aprovado ou recusado.
- **Busca e filtros:** por título, cliente e status, em ordem de data ou valor.
- **Compartilhar:** o orçamento vira uma imagem PNG, pronta para enviar ao cliente.
- **Duplicar:** um orçamento antigo serve de base para um novo.
- **Dois idiomas:** português e inglês, com a escolha salva.

## Decisões técnicas

### Dinheiro em centavos

Os preços são números inteiros, em centavos, e só viram texto formatado na hora de mostrar.

**O que pesou:** guardar `19,90` como decimal acumula erro de arredondamento nas somas. O custo é converter na entrada e na saída.

### O orçamento compartilhado é a própria tela

O app captura a área do orçamento e abre a folha de compartilhar do sistema.

**O que pesou:** um PDF permitiria copiar o texto e imprimir melhor. A imagem dispensa um segundo layout e abre em qualquer conversa.

### Rascunho de filtros

A escolha em andamento fica dentro da folha de filtros, e a lista só muda ao tocar em aplicar.

**O que pesou:** são dois estados em vez de um. Em troca, fechar a folha descarta a mudança.

### Um só lugar para ler e gravar

Criar, editar, duplicar e apagar passam por um único arquivo, sobre o AsyncStorage.

**O que pesou:** cada mudança regrava a lista inteira. Para poucos orçamentos isso basta; para muitos, um banco como o SQLite seria melhor.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) 20.19 ou superior
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (iOS apenas em macOS)

O projeto usa build nativo, não Expo Go.

### Instalação e execução

```bash
git clone https://github.com/EnzoFelyx/QuoteManager.git
cd QuoteManager
npm install
npm run android   # gera e abre o app no Android
npm run ios       # o mesmo, no iOS
npm start         # servidor de desenvolvimento (com o app já instalado)
```

## Stack e estrutura

| Tecnologia | Papel no projeto |
|---|---|
| React Native, Expo e TypeScript | Base do app |
| React Navigation | Navegação em pilha |
| React Hook Form | Formulário e validação |
| AsyncStorage | Orçamentos e idioma salvos no aparelho |
| i18next | Português e inglês |
| react-native-view-shot e expo-sharing | Orçamento como imagem |

```
├── src/
│   ├── app/          # Telas: Welcome, Home, Details e NewOrder
│   ├── components/   # Componentes reutilizáveis
│   ├── routes/       # Navegação
│   ├── storage/      # Leitura e gravação dos orçamentos
│   ├── styles/       # Cores e fontes
│   ├── utils/        # Formatação e cálculo de desconto
│   └── mock/         # Orçamentos de exemplo
├── i18n/             # Configuração dos idiomas
└── config/locales/   # Textos em português e inglês
```

## Limites conhecidos

- O projeto não compila num sistema que diferencia maiúsculas, como o Linux: o código importa `pt_br.json`, e o arquivo se chama `pt_BR.json`.
- Trocar o idioma não traduz os orçamentos de exemplo que já foram criados.
- Não há testes automáticos.

## Créditos

Feito a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).

## Autor

**Enzo Felix**, engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
