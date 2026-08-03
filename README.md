# Menuapp Frontend

Aplicación móvil construida con Expo + React Native + NativeWind.

## Requisitos

- Node.js 22.22.0 
- npm o pnpm
- Expo CLI
- Android Studio / iOS Simulator o dispositivo físico

## Instalar dependencias

```bash
cd menu_cafeteria_9A
npm install
```

## Ejecutar el proyecto

```bash
npm start
```

O directamente:

```bash
npx expo start
```

## Ejecutar en emulador o dispositivo

```bash
npm run android
npm run ios
```

## Conectar con el backend

Asegúrate de que el backend FastAPI esté corriendo en:

```text
http://127.0.0.1:8000
```

Si usas variables de entorno para la API, puedes definir algo como:

```env
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000
```

## Estructura principal

```text
menu_cafeteria_9A/
├── App.tsx
├── components/
├── assets/
├── global.css
├── package.json
└── tsconfig.json
```

## Notas

- El proyecto usa Expo SDK y React Native.
- El alias `@/` está configurado en `tsconfig.json` para imports más limpios.
- Si el proyecto no arranca, verifica que `npm install` haya terminado correctamente y que el backend esté levantado en el puerto 8000.
