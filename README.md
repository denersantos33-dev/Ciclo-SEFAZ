# Ciclo SEFAZ — app offline

Aplicativo web instalável (PWA) para acompanhar o ciclo de 36 blocos de estudo.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Abra **Settings > Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e abra o endereço `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar no iPhone
1. Abra o endereço publicado no Safari.
2. Toque em **Compartilhar**.
3. Escolha **Adicionar à Tela de Início**.
4. Confirme em **Adicionar**.

## Offline
Abra o aplicativo uma vez com internet para que o service worker armazene os arquivos. Depois disso, ele abre sem conexão. O progresso fica salvo localmente no aparelho e não sincroniza automaticamente entre dispositivos.

## Personalizar
Edite os nomes e quantidades de blocos no array `subjects` do arquivo `app.js`.
