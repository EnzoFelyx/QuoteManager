# Quote Manager

Aplicativo mobile para criação, gerenciamento e compartilhamento de orçamentos, desenvolvido a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).

[Vídeo do projeto](https://youtu.be/8I1GBpph6jo)

## Sobre o Projeto

O Quote Manager é uma aplicação mobile que permite aos usuários criar e gerenciar orçamentos de serviços de forma prática e intuitiva. Com ele, você pode:

- Criar orçamentos com múltiplos serviços
- Acompanhar o status dos orçamentos (rascunho, enviado, aprovado, recusado)
- Aplicar descontos aos orçamentos
- Filtrar e ordenar orçamentos por diversos critérios
- Compartilhar orçamentos como imagem (screenshot)
- Duplicar orçamentos existentes para reutilização rápida
- Suporte a múltiplos idiomas (Português e Inglês)

## Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| React Native | 0.81.5 | Framework para desenvolvimento mobile |
| TypeScript | 5.9.2 | Superset JavaScript com tipagem estática |
| Expo | 54.0.30 | Plataforma para desenvolvimento React Native |
| React | 19.1.0 | Biblioteca para construção de interfaces |

## Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (para emulador Android) ou [Xcode](https://developer.apple.com/xcode/) (para emulador iOS - apenas macOS)
- Dispositivo físico com [Expo Go](https://expo.dev/client) instalado (opcional)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta do projeto
cd QuoteManager

# Instale as dependências
npm install
```

## Executando o Projeto

```bash
# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS (apenas macOS)
npm run ios

# Executar na Web
npm run web
```

## Estrutura do Projeto

```
QuoteManager/
├── src/
│   ├── app/                    # Telas da aplicação
│   │   ├── Welcome.tsx         # Tela de boas-vindas
│   │   ├── Home/               # Tela principal (lista de orçamentos)
│   │   ├── Details/            # Tela de detalhes do orçamento
│   │   └── NewOrder/           # Tela de criação/edição
│   ├── components/             # Componentes reutilizáveis
│   ├── routes/                 # Configuração de navegação
│   ├── storage/                # Camada de persistência de dados
│   ├── styles/                 # Estilos globais e tema
│   ├── utils/                  # Funções utilitárias
│   ├── types/                  # Definições de tipos TypeScript
│   └── mock/                   # Dados de exemplo
├── i18n/                       # Configuração de internacionalização
├── config/locales/             # Arquivos de tradução
├── android/                    # Projeto nativo Android
└── ios/                        # Projeto nativo iOS
```

## Bibliotecas Utilizadas

### Navegação
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @react-navigation/native | 7.1.26 | Navegação principal |
| @react-navigation/native-stack | 7.9.0 | Navegação em pilha |
| @react-navigation/elements | 2.9.3 | Elementos de navegação |

### Interface e Componentes
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| lucide-react-native | 0.562.0 | Biblioteca de ícones |
| react-native-safe-area-context | 5.6.0 | Gerenciamento de área segura |
| react-native-screens | 4.16.0 | Telas nativas otimizadas |
| react-native-svg | 15.15.1 | Suporte a SVG |

### Gerenciamento de Estado e Formulários
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| react-hook-form | 7.70.0 | Gerenciamento de formulários |
| @react-native-async-storage/async-storage | 2.2.0 | Persistência local de dados |

### Internacionalização
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| i18next | 25.7.4 | Framework de i18n |
| react-i18next | 16.5.1 | Bindings React para i18next |
| expo-localization | 17.0.8 | Detecção de idioma do dispositivo |

### Utilitários
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| date-fns | 4.1.0 | Manipulação de datas |
| react-native-share | 12.2.2 | Compartilhamento nativo |
| expo-sharing | 14.0.8 | API de compartilhamento Expo |
| react-native-view-shot | 4.0.3 | Captura de screenshots |
| expo-status-bar | 3.0.9 | Gerenciamento da barra de status |

### Dependências de Desenvolvimento
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @types/react | 19.1.10 | Tipos TypeScript para React |
| typescript | 5.9.2 | Compilador TypeScript |

## Funcionalidades

- **Criar Orçamentos**: Adicione título, nome do cliente e múltiplos serviços com preços e quantidades
- **Gerenciar Status**: Acompanhe orçamentos como rascunho, enviado, aprovado ou recusado
- **Aplicar Descontos**: Adicione descontos percentuais aos seus orçamentos
- **Filtrar e Ordenar**: Encontre orçamentos por status, título ou cliente; ordene por data ou valor
- **Compartilhar**: Exporte orçamentos como imagem PNG para compartilhar
- **Duplicar**: Crie novos orçamentos baseados em existentes
- **Multi-idioma**: Suporte completo a Português (BR) e Inglês (US)

## Armazenamento

O aplicativo utiliza AsyncStorage para persistência local dos dados, não requerendo conexão com servidor ou banco de dados externo. Todos os dados são armazenados no dispositivo do usuário.

---

Desenvolvido com base em projeto da [Rocketseat](https://www.rocketseat.com.br/)

## Ambiente
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## 👷 Autor 

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com.
* [Linkedin](https://www.linkedin.com/in/enzofelyx/)

---

# Quote Manager (English Version)

Mobile application for creating, managing, and sharing quotes, developed based on a [Rocketseat](https://www.rocketseat.com.br/) project.

[Project video](https://www.youtube.com/watch?v=UodHUOd97Fw&feature=youtu.be) 

## About the Project

Quote Manager is a mobile application that allows users to create and manage service quotes in a practical and intuitive way. With it, you can:

- Create quotes with multiple services
- Track quote status (draft, sent, approved, rejected)
- Apply discounts to quotes
- Filter and sort quotes by various criteria
- Share quotes as images (screenshot)
- Duplicate existing quotes for quick reuse
- Support for multiple languages (Portuguese and English)

## Technologies Used

| Technology | Version | Description |
|------------|---------|-------------|
| React Native | 0.81.5 | Framework for mobile development |
| TypeScript | 5.9.2 | JavaScript superset with static typing |
| Expo | 54.0.30 | Platform for React Native development |
| React | 19.1.0 | Library for building interfaces |

## Prerequisites

Before you begin, you will need to have the following tools installed on your machine:

- [Node.js](https://nodejs.org/en/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (for Android emulator) or [Xcode](https://developer.apple.com/xcode/) (for iOS emulator - macOS only)
- Physical device with [Expo Go](https://expo.dev/client) installed (optional)

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project folder
cd QuoteManager

# Install dependencies
npm install
```

## Running the Project

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web
npm run web
```

## Project Structure

```
QuoteManager/
├── src/
│   ├── app/                    # Application screens
│   │   ├── Welcome.tsx         # Welcome screen
│   │   ├── Home/               # Main screen (quote list)
│   │   ├── Details/            # Quote details screen
│   │   └── NewOrder/           # Create/edit screen
│   ├── components/             # Reusable components
│   ├── routes/                 # Navigation configuration
│   ├── storage/                # Data persistence layer
│   ├── styles/                 # Global styles and theme
│   ├── utils/                  # Utility functions
│   ├── types/                  # TypeScript type definitions
│   └── mock/                   # Sample data
├── i18n/                       # Internationalization configuration
├── config/locales/             # Translation files
├── android/                    # Native Android project
└── ios/                        # Native iOS project
```

## Libraries Used

### Navigation
| Library | Version | Description |
|---------|---------|-------------|
| @react-navigation/native | 7.1.26 | Main navigation |
| @react-navigation/native-stack | 7.9.0 | Stack navigation |
| @react-navigation/elements | 2.9.3 | Navigation elements |

### Interface and Components
| Library | Version | Description |
|---------|---------|-------------|
| lucide-react-native | 0.562.0 | Icon library |
| react-native-safe-area-context | 5.6.0 | Safe area management |
| react-native-screens | 4.16.0 | Optimized native screens |
| react-native-svg | 15.15.1 | SVG support |

### State Management and Forms
| Library | Version | Description |
|---------|---------|-------------|
| react-hook-form | 7.70.0 | Form management |
| @react-native-async-storage/async-storage | 2.2.0 | Local data persistence |

### Internationalization
| Library | Version | Description |
|---------|---------|-------------|
| i18next | 25.7.4 | i18n framework |
| react-i18next | 16.5.1 | React bindings for i18next |
| expo-localization | 17.0.8 | Device language detection |

### Utilities
| Library | Version | Description |
|---------|---------|-------------|
| date-fns | 4.1.0 | Date manipulation |
| react-native-share | 12.2.2 | Native sharing |
| expo-sharing | 14.0.8 | Expo sharing API |
| react-native-view-shot | 4.0.3 | Screenshot capture |
| expo-status-bar | 3.0.9 | Status bar management |

### Development Dependencies
| Library | Version | Description |
|---------|---------|-------------|
| @types/react | 19.1.10 | TypeScript types for React |
| typescript | 5.9.2 | TypeScript compiler |

## Features

- **Create Quotes**: Add title, customer name, and multiple services with prices and quantities
- **Manage Status**: Track quotes as draft, sent, approved, or rejected
- **Apply Discounts**: Add percentage discounts to your quotes
- **Filter and Sort**: Find quotes by status, title, or customer; sort by date or value
- **Share**: Export quotes as PNG images to share
- **Duplicate**: Create new quotes based on existing ones
- **Multi-language**: Full support for Portuguese (BR) and English (US)

## Storage

The application uses AsyncStorage for local data persistence, not requiring connection to a server or external database. All data is stored on the user's device.

---

Developed based on a [Rocketseat](https://www.rocketseat.com.br/) project

## Environment
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## Author

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com
* [Linkedin](https://www.linkedin.com/in/enzofelyx/) 