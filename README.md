# Bank Practical Test (React Native)

Pequeña aplicación React Native que consume una API de bancos y muestra una lista de ellos. Almacena la respuesta localmente en caché mediante AsyncStorage para evitar llamadas de red innecesarias.

## Tech Stack

- React Native CLI
- TypeScript
- Zustand (estado global)
- AsyncStorage (cache)
- React Navigation (list -> details)
- Jest + Testing Library (unit + integration tests)

---

## Requirements covered (from the test)

- ✅ React Native project created using **React Native CLI**
- ✅ **TypeScript**
- ✅ GET request to the provided endpoint
- ✅ Enlistar los bancos con su nombre, descripción, antigüedad y URL.
- ✅ Cache TTL configurable via env variable. (AsyncStorage)
- ✅ Unit tests + integration test
- ✅ Documentación (README)

---

## Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Environment variables

Crear archivo en la raiz del proyecto con el nombre `.env`:

```env
API_URL=https://api.jsonbin.io/v3/b/697b818c43b1c97be9552d17
CACHE_MINUTES=60
```

### 3) Run iOS

```bash
cd ios && pod install && cd ..
npm run ios
```

### 4) Run Android

Asegúrese de que el SDK de Android esté configurado (ANDROID_HOME / sdk.dir) y que haya un emulador/dispositivo en ejecución.

```bash
npm run android
```

Ejemplo:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
```

---

## App behavior

### Data flow (simple)

1. Al iniciar la aplicación, intenta leer los bancos en caché de **AsyncStorage**.
2. Si la caché existe y aún es válida (TTL), la utiliza.
3. Si la caché falta o ha caducado, o si el usuario realiza una extracción para actualizar, la recupera de la API y actualiza la caché.

### Screens

- **Bank List**: list of banks + pull-to-refresh + clear cache
- **Bank Details**: shows full info and allows opening the bank URL

---

## Code structure (feature-based)

```
src/
  app/navigation/            # Navigation setup
  modules/banks/
    data/                    # API + AsyncStorage + cache logic
    entities/                # Types (Bank)
    presenters/              # Store (Zustand) + small helpers (sorting)
    views/                   # Screens
  shared/             # shared across modules
    config/             # env + api url builder
    theme/              # colors + typography + spacing
    components/         # shared UI components
```

**¿Por qué esta estructura?**  
Mantiene la función (bancos) en un solo lugar y separa:

- UI (screens)
- state (store)
- data (api/cache)

---

## Cache details

- Stored keys:
  - `banks.cache` (JSON array)
  - `banks.cache.ts` (timestamp)
- TTL controlled via `.env` → `CACHE_MINUTES`

---

## Tests

### Run tests

```bash
npm test
```

### ¿Qué se prueba?

- **Unit**
  - Asistente de ordenación (presenter)
  - Comportamiento de lectura/escritura de AsyncStorage (read/write)
- **Integration**
  - BankListScreen renderiza los datos tras la obtención de datos de la API (fetch mocked)

---

## Notes

- Se espera que la respuesta de la API contenga una propiedad `record`.
- Si el formato de la respuesta cambia, debe actualizarse `fetchBanks`.

---

## Author

Brayan Gachuz Davila
