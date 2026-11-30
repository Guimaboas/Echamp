# eChamp Mobile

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

## Observações importantes
- Os seis campeonatos são os mesmos dados demonstrativos encontrados no site enviado.
- O projeto web informa que login/área restrita ainda são demonstrativos e não há autenticação real. Por isso, esta versão mobile não simula um login funcional.
- O arquivo `supabase-config.js` do site contém apenas campos de configuração vazios. Não foram fornecidas credenciais reais; portanto, o aplicativo usa os dados demonstrativos locais e não afirma estar conectado ao Supabase.
- O número de WhatsApp e as regras de inscrição foram reaproveitados dos arquivos JavaScript do site.
- Para adicionar integrantes, matrículas, imagens e capturas reais ao README, o grupo deve preencher os dados de identificação e executar o aplicativo para capturar telas.

## Integrantes
Preencher com os nomes, matrículas, links GitHub e divisão de tarefas do grupo.
