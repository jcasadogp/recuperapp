# RecuperApp

[![Google Play](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fplay.rajkumaar.co.in%2Fjson%3Fid%3Dirycis.recuperapp2&query=%24.version&label=Google%20Play&prefix=v&logo=googleplay&logoColor=white&color=3DDC84)](https://play.google.com/store/apps/details?id=irycis.recuperapp2)
[![App Store](https://img.shields.io/itunes/v/6743170944?label=App%20Store&logo=apple&logoColor=white&color=0D96F6)](https://apps.apple.com/es/app/recuperapp/id6743170944)

App móvil desarrollada con Ionic + Angular para la medir la recuperación física tras una fractura de cadera y la intervención quirúrgica necesaria.

---

## Requisitos previos

| Herramienta        | Versión recomendada                          |
|--------------------|----------------------------------------------|
| Node.js            | v20.x (LTS)                                  |
| npm                | v10.x                                        |
| Ionic CLI          | v7.x                                         |
| Xcode (solo macOS) | 15+ (necesario para builds de iOS)           |
| Android Studio     | Hedgehog+ (necesario para builds de Android) |

```bash
node --version
npm --version

# Instalar/actualizar nvm (opcional pero recomendado para gestionar versiones de Node)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
source ~/.zshrc
nvm install --lts

# Instalar Xcode command line tools (solo macOS, necesario para iOS)
xcode-select --install
```

---

## Configuración del entorno local

### 1. Token de REDCap (API)

La app se comunica con REDCap a través de su API. Para autenticar las peticiones,
REDCap emite un **token de API personal** a cada usuario que tiene ese permiso habilitado
en el proyecto.

Esto significa que **solo los usuarios con permisos de API en REDCap** podrán ejecutar
la app en local y probar modificaciones que impliquen comunicación con la base de datos.
Si no tienes ese permiso, contacta con el administrador del proyecto en REDCap.

Una vez tengas tu token, crea el archivo `env.local.ts` en la **raíz del proyecto**
(junto a `src/`). Este archivo está en `.gitignore` y **nunca debe subirse a Git**.

```ts
// env.local.ts
export const REDCAP_TOKEN = 'PON_AQUI_TU_TOKEN_DE_API';
```

Para obtener tu token: REDCap → *My Profile* → *API Token*.

---

### 2. Keystore de Android (para publicar en Google Play)

Para publicar actualizaciones en Google Play Console, la app debe firmarse con el
mismo keystore que se usó al publicarla por primera vez. Sin él, Google rechazará
cualquier actualización.

Coloca el archivo `key.recuperapp.jks` en la **raíz del proyecto** (junto a `src/`).
Este archivo está en `.gitignore` y **nunca debe subirse a Git**.

Solicita al responsable anterior (por un canal seguro, no por email):
- El archivo `key.recuperapp.jks`
- La contraseña del keystore (*keystore password*)
- El alias de la clave (*key alias*)
- La contraseña de la clave (*key password*)

> ⚠️ **Este archivo es irremplazable.** Si se pierde, no es posible publicar
> actualizaciones de la app bajo el mismo paquete en Google Play.

---

## Instalación y desarrollo

```bash
# Instalar/actualizar Ionic CLI
npm install -g @ionic/cli

# Instalar dependencias del proyecto
npm install

# Probar en el navegador (desarrollo, sin funcionalidades nativas)
ionic serve
```

---

## Build para dispositivos (iOS y Android)

### Modo visual de la app

En `src/app/app.module.ts` el modo visual está configurado como:

```ts
IonicModule.forRoot({ mode: 'ios' })
```

Esto hace que la app tenga apariencia iOS en **todas las plataformas**, incluyendo Android.
Puedes dejarlo así (es una decisión de diseño válida y habitual), o cambiarlo a `'md'`
antes de hacer el build de Android si prefieres apariencia Material Design nativa.

| Valor        | Resultado                                           |
|--------------|-----------------------------------------------------|
| `'ios'`      | Apariencia iOS en todas las plataformas             |
| `'md'`       | Apariencia Material Design en todas las plataformas |
| *(sin mode)* | Cada plataforma usa su estilo nativo                |

Si optas por builds diferenciados, recuerda cambiar el valor, hacer el build,
y revertirlo para la otra plataforma.

---

### Iconos y splash screen

Los iconos y splash screens de la app se generan a partir de los assets originales
en `src/assets/`. Solo es necesario regenerarlos si esos archivos cambian.

```bash
# Android
npx capacitor-assets generate --android --assetPath src/assets

# iOS (solo macOS)
npx capacitor-assets generate --ios --assetPath src/assets
```

Esto sobreescribe los recursos en las carpetas nativas (`android/`, `ios/`).
No es necesario ejecutarlo en cada build.

---

### Primera vez (inicialización de las plataformas)

Solo es necesario ejecutar `ionic cap add` la primera vez que se configura el proyecto
en una máquina nueva:

```bash
ionic build

ionic cap add android
ionic cap add ios        # solo macOS
```

### Builds sucesivos (el día a día)

A partir de la primera vez, `ionic cap add` ya no es necesario. Solo hay que compilar
y sincronizar:

```bash
ionic build

ionic cap copy android
ionic cap sync android

ionic cap copy ios       # solo macOS
ionic cap sync ios
```

> `copy` traslada los archivos web compilados a las carpetas nativas.
> `sync` hace lo mismo y además actualiza los plugins de Capacitor.
> En la práctica, con `sync` es suficiente; `copy` es más rápido si no han
> cambiado los plugins.

---

## Despliegue

### Android (Google Play Console)

1. Sincroniza y abre Android Studio:
   ```bash
   ionic cap sync android
   ionic cap open android
   ```

2. Actualiza la versión en **`android/app/build.gradle`** (módulo `:app`):
   - `versionCode` → incrementar **siempre** en cada subida (número entero, ej. `12`)
   - `versionName` → cambiar solo si es una nueva versión pública (ej. `"1.3.0"`)

3. Genera el bundle firmado:
   **Build → Generate Signed Bundle or APK → Android App Bundle → Next**
   - *Key store path*: selecciona `key.recuperapp.jks` (ver sección *Keystore* más arriba)
   - Introduce la contraseña del keystore, el alias y la contraseña de la clave
   - Selecciona el build variant **`release`** → **Finish**

4. El archivo `.aab` generado se encuentra en:
   `android/app/release/app-release.aab`

5. Súbelo a [Google Play Console](https://play.google.com/console) →
   tu app → *Production* (o el track correspondiente) → *Create new release* → sube el `.aab`.

6. Cuando la versión esté publicada, actualiza la insignia **Google Play** al principio
   de este README con el nuevo `versionName` y `versionCode`.

---

### iOS (App Store Connect)

1. Sincroniza y abre Xcode:
   ```bash
   ionic cap sync ios
   ionic cap open ios
   ```

2. Actualiza la versión si es necesario en el panel del proyecto → target *App* → pestaña *General*:
   - **Version** → versión pública visible por el usuario (ej. `1.3.0`)
   - **Build** → incrementar **siempre** en cada subida (ej. `42`)

3. Selecciona como destino **Any iOS Device (arm64)** (no un simulador).

4. Archiva la app:
   **Product → Archive** — espera a que termine. Se abrirá el *Organizer* automáticamente.

5. En el *Organizer*:
   **Distribute App → App Store Connect → Upload** → sigue el asistente con las opciones por defecto.

6. Tras unos minutos la build aparece en [App Store Connect](https://appstoreconnect.apple.com) →
   tu app → *TestFlight* o *App Store* → selecciona la build y completa la información del release.

7. Cuando Apple apruebe la versión y esté disponible en el App Store, actualiza la insignia
   **App Store** al principio de este README con la nueva *Version* y *Build*.

> ⚠️ Para subir a App Store necesitas estar en el **Apple Developer Program**
> y tener los certificados y perfiles de distribución configurados en Xcode.
