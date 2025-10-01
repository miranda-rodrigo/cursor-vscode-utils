# Cursor macOS Utilities

Extensão exclusiva para macOS que adiciona utilitários rápidos ao Explorer do VS Code e um atalho para o Finder.

- Open in Finder (revela/abre no Finder) e copia o caminho para a área de transferência
- Open Dedicated Terminal (VS Code): abre terminal integrado no diretório do item e copia o caminho
- Open Terminal.app (Finder): para uso via Atalho/Serviço do Finder, abre o Terminal.app no diretório do item e copia o caminho

## Requisitos

- macOS (a extensão é publicada com `os: ["darwin"]`)
- VS Code 1.90+

## Comandos no VS Code

- Cursor Utils: Open in Finder (copy path)
- Cursor Utils: Open Dedicated Terminal (copy path)
- Cursor Utils: Open Terminal.app (copy path)

Todos os comandos copiam automaticamente o caminho completo (arquivo ou pasta) para a área de transferência.

### Comportamento do Terminal

- Executado no Explorer do VS Code → abre o terminal integrado no diretório alvo
- Executado no Finder → use o Atalho/Serviço abaixo para abrir o Terminal.app (nativo) no diretório alvo

> Extensões do VS Code não são executadas a partir do Finder. Para o comportamento nativo no Finder, use o Atalho/Serviço a seguir.

## Atalho do Finder (Quick Action) – Terminal.app + copiar caminho

Incluímos `scripts/open_terminal_and_copy.sh` para uso com Atalhos (Shortcuts) ou Automator.

### Opção A: Shortcuts.app
1. Abra o app Atalhos e crie um novo Atalho Rápido (Quick Action)
2. Ação: “Executar Script do Shell”
3. Shell: `/bin/bash`
4. Entrada: “Recebe Arquivos ou Pastas” do Finder
5. Script:
```bash
/bin/bash "/caminho/para/o/repo/scripts/open_terminal_and_copy.sh" "$@"
```
6. Salve. No Finder, clique direito em um arquivo/pasta e execute o atalho.

### Opção B: Automator (Quick Action/Serviço)
1. Abra o Automator e crie um **Quick Action**
2. “Workflow receives” → `files or folders` em `Finder`
3. Adicione “Run Shell Script”
4. “Pass input” → `as arguments`
5. Script:
```bash
/bin/bash "/caminho/para/o/repo/scripts/open_terminal_and_copy.sh" "$@"
```
6. Salve. Use via clique direito no Finder.

O script abre o Terminal.app no diretório do item e copia o caminho (via `pbcopy`).

## Desenvolvimento

```bash
npm install
npm run compile
```

Abra no VS Code e pressione F5 para depurar.

## Publicar no Marketplace

1. Atualize `publisher` no `package.json`
2. Instale o `vsce`: `npm install`
3. Gere pacote: `npm run package` ou publique: `npm run publish`

## Licença

MIT

