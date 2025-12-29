# 🛠️ Environment Setup (Node + TypeScript)

## Requirements
- **Windows**
- **Git**
- **Node.js (LTS)** (using **nvm-windows** is recommended on Windows)

---

## 1. Install Node using nvm
Using **nvm** is recommended to lock the Node version per project.

### Use the LTS version
```bash
# Install and use the LTS version
nvm install lts
nvm use lts
# Verify the version
node -v
````

### Use the version defined in `.nvmrc`

If the repository includes a `.nvmrc` file, you can install and use the defined version with:

```bash
nvm install
nvm use
```

> Note: On Windows, it is recommended to install the Windows-specific version of nvm (**nvm-windows**) and run the commands from PowerShell or CMD.

---

## 2. Install dependencies

From the project root:

```bash
npm install
```

---

## 3. Development

Run the project in development mode (with hot reload if configured):

```bash
npm run dev
```

---

## 4. Build and run

Compile TypeScript:

```bash
npm run build
```

Run the application in production:

```bash
npm start
```

---

## 5. Available scripts

* `dev` → Development (with hot reload)
* `build` → TypeScript compilation
* `typecheck` → Type checking
* `lint` / `lint:fix` → Linting and automatic fixes
* `test` / `coverage` → Tests and coverage

---

## Important notes

* **Node LTS** is mandatory (see `engines` in `package.json`).
* The project uses **TypeScript** and follows **Clean Architecture** principles.
* **nvm** only manages the Node version, not system-wide packages.

[← Back to Main README](README.md)
