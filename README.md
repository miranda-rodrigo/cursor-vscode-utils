# Cursor macOS Utilities

🎯 **Extensão exclusiva para macOS que adiciona utilitários rápidos ao Explorer do Cursor!**

Esta extensão adiciona 3 comandos úteis ao menu de contexto do Explorer no Cursor, todos com cópia automática do caminho para a área de transferência:

## ✨ Funcionalidades

### 1. 🗂️ Open in Finder (copy path)
- Abre o Finder e revela o arquivo/pasta selecionado
- Copia automaticamente o caminho completo para a área de transferência

### 2. 💻 Open Dedicated Terminal (copy path)
- Abre um terminal integrado do Cursor no diretório do item
- Nomeia o terminal como `Dedicated: [nome-da-pasta]`
- Copia automaticamente o caminho para a área de transferência

### 3. 🖥️ Open Terminal.app (copy path)
- Abre o Terminal.app nativo do macOS no diretório do item
- Usa AppleScript para comportamento confiável
- Copia automaticamente o caminho para a área de transferência

## 🚀 Como Usar

### Instalação Concluída ✅

A extensão já está instalada no seu Cursor! Para usar:

1. **Abra qualquer projeto no Cursor**
2. **No Explorer (painel esquerdo), clique direito em qualquer arquivo ou pasta**
3. **Você verá os 3 novos comandos no menu de contexto:**
   - `Open in Finder (copy path)`
   - `Open Dedicated Terminal (copy path)`
   - `Open Terminal.app (copy path)`

### Atalhos de Teclado (Opcional)

Você pode adicionar atalhos personalizados:
1. Abra as configurações do Cursor (`Cmd + ,`)
2. Procure por "Keyboard Shortcuts"
3. Pesquise por "cursorUtils" para encontrar os comandos
4. Defina suas teclas de atalho preferidas

## 📋 Requisitos

- ✅ **macOS** (extensão exclusiva para macOS)
- ✅ **Cursor** (baseado no VS Code 1.90+)

## 🔧 Desenvolvimento

Se você quiser modificar a extensão:

```bash
# Clonar/navegar para o diretório do projeto
cd /Users/rodrigomiranda/useful-repos/cursor-vscode-utils

# Instalar dependências
npm install

# Compilar TypeScript
npm run compile

# Criar novo pacote VSIX
npm run package

# Instalar nova versão no Cursor
cursor --install-extension cursor-vscode-utils-0.0.1.vsix
```

## 🎉 Pronto para Usar!

A extensão está instalada e funcionando no seu Cursor. Teste agora:

1. Abra qualquer pasta no Cursor
2. Clique direito em um arquivo no Explorer
3. Experimente os novos comandos!

Todos os comandos copiam o caminho para sua área de transferência automaticamente, facilitando o uso em outros aplicativos.

---

**Aproveite sua produtividade aprimorada no Cursor!** 🚀

## 📄 Licença

MIT
