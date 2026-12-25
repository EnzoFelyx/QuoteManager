# Quote Manager

A quotes app in React Native: build the list of services, apply a discount, track the status, and send it to the client as an image.

[Português](README.md) · **English**

[Video](https://youtu.be/UodHUOd97Fw)

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?logo=reacthookform&logoColor=white)

| Quotes | Details | Filters |
|:---:|:---:|:---:|
| <img src="docs/screenshots/orcamentos.png" width="230" alt="List of quotes with client, amount, and status"> | <img src="docs/screenshots/detalhe.png" width="230" alt="Quote with services, discount, and a share button"> | <img src="docs/screenshots/filtros.png" width="230" alt="Filters by status, sorted by date or amount"> |

> **Status:** finished study project, based on a Rocketseat project. The images show the app open in the browser, in Portuguese, with the sample data it ships with.

## What it does

- **Full quote:** a title, a client, and several services, each with a price and a quantity.
- **Percentage discount:** the total is recalculated as you type.
- **Status:** draft, sent, approved, or declined.
- **Search and filters:** by title, client, and status, sorted by date or amount.
- **Share:** the quote becomes a PNG image, ready to send to the client.
- **Duplicate:** an old quote becomes the base for a new one.
- **Two languages:** Portuguese and English, with the choice saved.

## Technical decisions

### Money in cents

Prices are whole numbers, in cents, and only become formatted text when shown.

**The trade-off:** storing `19.90` as a decimal builds up rounding errors in sums. The cost is converting on the way in and out.

### The shared quote is the screen itself

The app captures the quote area and opens the system share sheet.

**The trade-off:** a PDF would allow copying the text and printing better. An image needs no second layout and opens in any chat.

### A draft for the filters

The choice in progress stays inside the filter sheet, and the list only changes when you tap apply.

**The trade-off:** there are two states instead of one. In return, closing the sheet discards the change.

### One place to read and write

Creating, editing, duplicating, and deleting all go through a single file, on top of AsyncStorage.

**The trade-off:** every change rewrites the whole list. That is enough for a few quotes; for many, a database such as SQLite would be better.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 20.19 or higher
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (iOS on macOS only)

The project uses a native build, not Expo Go.

### Installing and running

```bash
git clone https://github.com/EnzoFelyx/QuoteManager.git
cd QuoteManager
npm install
npm run android   # builds and opens the app on Android
npm run ios       # the same, on iOS
npm start         # development server (with the app already installed)
```

## Stack and structure

| Technology | Role in the project |
|---|---|
| React Native, Expo, and TypeScript | App foundation |
| React Navigation | Stack navigation |
| React Hook Form | Form and validation |
| AsyncStorage | Quotes and language saved on the device |
| i18next | Portuguese and English |
| react-native-view-shot and expo-sharing | The quote as an image |

```
├── src/
│   ├── app/          # Screens: Welcome, Home, Details, and NewOrder
│   ├── components/   # Reusable components
│   ├── routes/       # Navigation
│   ├── storage/      # Reading and writing quotes
│   ├── styles/       # Colors and fonts
│   ├── utils/        # Formatting and discount math
│   └── mock/         # Sample quotes
├── i18n/             # Language setup
└── config/locales/   # Text in Portuguese and English
```

## Known limits

- The project doesn't build on a case-sensitive system such as Linux: the code imports `pt_br.json`, and the file is named `pt_BR.json`.
- Changing the language doesn't translate the sample quotes already created.
- There are no automated tests.

## Credits

Based on a [Rocketseat](https://www.rocketseat.com.br/) project.

## Author

**Enzo Felix**, software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
