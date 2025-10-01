# Explorer Tools para macOS

**Explorer Tools para macOS** é uma extensão poderosa do VS Code desenvolvida exclusivamente para usuários macOS. Ela aprimora o menu de contexto do File Explorer com operações essenciais de arquivos e pastas, e **automaticamente copia o caminho para sua área de transferência** com cada ação.

![Explorer Tools Demo](./media/demo.gif)

## 🎯 Recursos Principais

### ✨ Cópia Automática de Caminho
**REQUISITO CRÍTICO IMPLEMENTADO**: Todos os comandos copiam automaticamente o caminho completo do arquivo/pasta para sua área de transferência!

### 🗂️ Abrir no Finder

Abre o arquivo ou pasta selecionado no Finder do macOS:
- Abre o Finder na localização exata
- **Copia automaticamente o caminho completo para a área de transferência**
- Funciona com arquivos e pastas

### 💻 Abrir Terminal Aqui

Abre um terminal na localização selecionada:
- Abre o terminal integrado do VS Code
- Terminal nomeado como `Terminal: <nome-da-pasta>` para fácil identificação
- **Copia automaticamente o caminho do diretório para a área de transferência**
- Para arquivos: abre o terminal no diretório pai
- Para pastas: abre o terminal na própria pasta

### 🪟 Abrir Nova Janela Aqui

Abre uma nova janela do VS Code focada no diretório selecionado:
- Sempre abre em uma **nova janela** (não em uma aba)
- **Copia automaticamente o caminho do diretório para a área de transferência**
- Para arquivos: abre o diretório pai
- Para pastas: abre a própria pasta
- Funciona perfeitamente com workspaces multi-root

## 🍎 Exclusivo para macOS

Esta extensão foi desenvolvida e otimizada exclusivamente para macOS. Ela não funcionará em sistemas Windows ou Linux.

## Como Funciona

```
┌─────────────────────────────────────────┐
│  Clique com botão direito no Explorer   │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│  Menu contextual aparece com 3 opções:  │
│  • Open in Finder (Copy Path)           │
│  • Open Terminal Here (Copy Path)       │
│  • Open New Window Here (Copy Path)     │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│  Ação executada + Caminho copiado! 📋   │
└─────────────────────────────────────────┘
```

## Instalação

### Do VSIX (Manual)

1. Baixe o arquivo `.vsix` dos releases
2. Abra o VS Code
3. Vá para a visualização de Extensões (`Cmd+Shift+X`)
4. Clique em `...` (Mais Ações) → `Install from VSIX...`
5. Selecione o arquivo baixado

### Do Marketplace (Quando Publicado)

1. Abra o VS Code
2. Vá para a visualização de Extensões (`Cmd+Shift+X`)
3. Procure por "Explorer Tools for macOS"
4. Clique em **Instalar**

**Nota**: Esta extensão requer macOS e não será instalada no Windows ou Linux.

## Uso

1. Abra a visualização **Explorer** no VS Code (barra lateral esquerda)
2. **Clique com o botão direito** em qualquer arquivo ou pasta
3. Selecione um dos novos comandos:
   - **Open in Finder (Copy Path)**
   - **Open Terminal Here (Copy Path)**
   - **Open New Window Here (Copy Path)**

### Cenários de Exemplo

**Cenário 1**: Você está trabalhando em `src/components/Button.tsx` e quer vê-lo no Finder
- Clique com o botão direito em `Button.tsx`
- Selecione **Open in Finder (Copy Path)**
- O Finder abre com `Button.tsx` selecionado
- O caminho completo é automaticamente copiado para a área de transferência! 📋

**Cenário 2**: Você precisa de um terminal na pasta `tests`
- Clique com o botão direito na pasta `tests`
- Selecione **Open Terminal Here (Copy Path)**
- Um novo terminal chamado `Terminal: tests` abre com `cwd` definido para `/path/to/project/tests`
- O caminho do diretório é automaticamente copiado para a área de transferência! 📋

**Cenário 3**: Você quer abrir uma janela separada do VS Code para a pasta `backend`
- Clique com o botão direito na pasta `backend`
- Selecione **Open New Window Here (Copy Path)**
- Uma nova janela do VS Code abre com `backend` como raiz do workspace
- O caminho do diretório é automaticamente copiado para a área de transferência! 📋

## Suporte de Plataforma

| Plataforma | Suportado | Notas |
|------------|-----------|-------|
| macOS      | ✅ Sim    | Suporte completo - desenvolvido especificamente para macOS |
| Windows    | ❌ Não    | A extensão não será instalada |
| Linux      | ❌ Não    | A extensão não será instalada |

## Melhorias Implementadas

### ✅ 1. Cópia Automática de Caminho (REQUISITO CRÍTICO)
- **Todas as 3 opções** agora copiam automaticamente o caminho completo para a área de transferência
- Mensagens de sucesso confirmam que o caminho foi copiado
- Funciona independentemente de qual opção o usuário escolher

### ✅ 2. Restrição de Plataforma
- Extensão configurada como exclusiva para macOS
- Campo `"os": ["darwin"]` no package.json impede instalação em outros sistemas
- Verificações no código mostram avisos se executado em plataformas não-macOS

### ✅ 3. Comportamento do Terminal
- Terminal sempre abre o terminal integrado do VS Code
- Nomeado como `Terminal: <nome-da-pasta>` para fácil identificação
- Comportamento consistente e previsível

### ✅ 4. Pronto para o Marketplace
- Metadados atualizados para publicação
- Nome atualizado para `explorer-tools-macos`
- Versão 1.0.0
- Descrição clara da funcionalidade de cópia de área de transferência
- Keywords apropriadas para descoberta
- Configuração de galleryBanner para melhor aparência
- Links de suporte e issues configurados

## Requisitos

- **SO**: Apenas macOS (darwin)
- **VS Code**: Versão 1.90.0 ou superior

## Desenvolvimento

### Pré-requisitos

- Node.js 16.x ou superior
- npm 8.x ou superior
- macOS (para funcionalidade completa)

### Configuração

```bash
# Clone o repositório
git clone https://github.com/your-username/explorer-tools-macos.git
cd explorer-tools-macos

# Instale dependências (apenas em macOS)
npm install

# Compile TypeScript
npm run compile

# Execute o linter
npm run lint

# Empacote a extensão
npm run package
```

## Solução de Problemas

### A extensão não instala

**Problema**: Não é possível instalar no Windows ou Linux

**Solução**: Esta extensão é exclusiva para macOS. Ela só será instalada em sistemas macOS.

### Caminho não copiado para a área de transferência

**Problema**: A área de transferência não contém o caminho após usar um comando

**Solução**: 
- Verifique as permissões da área de transferência do macOS para o VS Code
- Tente usar o comando novamente
- Verifique o painel de saída do VS Code para erros

### O Finder não abre

**Problema**: "Open in Finder" não funciona

**Solução**:
- Certifique-se de que o arquivo/pasta existe
- Verifique as permissões do macOS
- Tente abrir o Finder manualmente para verificar se está funcionando

## Checklist de Publicação ✅

- [x] Extensão restrita apenas ao macOS
- [x] Todos os comandos copiam o caminho para a área de transferência automaticamente
- [x] Menus aparecem para arquivos e pastas
- [x] macOS abre no Finder corretamente
- [x] Terminal abre com o `cwd` correto
- [x] Terminal nomeado adequadamente (`Terminal: <nome>`)
- [x] Nova janela do VS Code abre no diretório correto
- [x] Caminhos com espaços são tratados corretamente
- [x] Funciona com workspaces multi-root
- [x] Mensagens de sucesso indicam cópia para área de transferência
- [x] Compilação completa sem erros (`npm run compile`)
- [x] Linting passa (`npm run lint`)
- [x] Pacote compilado com sucesso

## Como Publicar no Marketplace

1. **Crie uma conta de publicador no Visual Studio Marketplace**
   - Acesse https://marketplace.visualstudio.com/
   - Crie uma conta de publicador

2. **Atualize o campo `publisher` no package.json**
   - Substitua `your-publisher-name` pelo nome do seu publicador

3. **Crie um Personal Access Token (PAT)**
   - Acesse https://dev.azure.com/
   - Crie um PAT com escopo `Marketplace (Manage)`

4. **Instale o vsce (se ainda não tiver)**
   ```bash
   npm install -g @vscode/vsce
   ```

5. **Faça login**
   ```bash
   vsce login your-publisher-name
   ```

6. **Empacote e publique**
   ```bash
   # Empacotar (cria arquivo .vsix)
   npm run package
   
   # Publicar
   vsce publish
   ```

## Licença

Esta extensão está licenciada sob a [Licença MIT](LICENSE).

## Suporte

Se você encontrar problemas ou tiver sugestões:

1. Verifique a seção [Solução de Problemas](#solução-de-problemas)
2. Procure em [GitHub Issues](https://github.com/your-username/explorer-tools-macos/issues)
3. Crie um novo issue com:
   - Sua versão do macOS
   - Versão do VS Code
   - Passos para reproduzir
   - Comportamento esperado vs real

## Créditos

Criado com ❤️ para a comunidade macOS + VS Code.

---

**Aproveite a funcionalidade aprimorada do Explorer com cópia automática de área de transferência!** 🚀 📋
