# eChamp Mobile
- Veja a documentação do nosso grupo clicando [aqui](https://yourwebsite.com](https://go.fliplink.me/view/884569A8-DCBF-4D2A-87AD-B1A88B038EB8).
Aplicativo mobile do eChamp desenvolvido com React Native, Expo e Expo Router.

## Funcionalidades
- Tela inicial com apresentação da plataforma.
- Listagem de campeonatos com pesquisa por nome/modalidade e filtro por situação.
- Tela de detalhes da competição.
- Contato com o organizador pelo WhatsApp quando as inscrições estiverem abertas.
- Favoritos salvos localmente com AsyncStorage. Os favoritos continuam disponíveis sem conexão depois de carregados.

## Requisitos
- Node.js 22.13.0 ou superior (recomendado para SDK 58).
- Expo Go instalado no celular.
- Computador e celular na mesma rede Wi-Fi (ou usar `npx expo start --tunnel`).

## Como executar
1. Extraia o projeto e abra a pasta `e-champ-mobile` no VS Code.
2. Execute `npm install`.
3. Execute `npx expo install --fix` para alinhar as dependências nativas ao SDK 58.
4. Execute `npx expo-doctor` para verificar a configuração.
5. Execute `npx expo start`.
6. Leia o QR Code com o Expo Go atualizado.
7. Se a rede local bloquear a conexão, execute `npx expo start --tunnel`.

## Dependências principais
- `expo`: ambiente de desenvolvimento.
- `expo-router`: navegação por arquivos.
- `@react-native-async-storage/async-storage`: armazenamento local dos favoritos.
- `react-native`: interface nativa.
- `expo-status-bar`: configuração da barra de status.

## Estrutura
```text
app/
  _layout.tsx
  (tabs)/
    _layout.tsx
    index.tsx
    campeonatos.tsx
  campeonato/
    [id].tsx
components/
  ChampionshipCard.tsx
  Screen.tsx
constants/
  theme.ts
data/
  championships.ts
hooks/
  useFavorites.ts
```

## Integrantes do grupo - Nome | RGM
- Esdras Marques 42763649
- Guilherme Marcondes 43393454
- Juliano Prianti 43726151
- Kauã Henrique 43498922
- Nicolas Faria 41980914
