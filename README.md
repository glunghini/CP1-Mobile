# Chat com Firebase

Aplicativo de chat 1 para 1 em React Native com TypeScript, usando Firebase Authentication
e Firebase Realtime Database. Desenvolvido para o CheckPoint 1 de Mobile Development & IoT.

## Integrantes

- David Alexandre Cordeiro Paixão – RM 557538
- Guilherme Lunghini Teixeira – RM 556892
- Marchel Augusto Ribeiro de Matos – RM 99856
- Tiago Morais Neto – RM 555619
- Vinicius Augusto Siqueira Gonçalves – RM 557065

## Descricao

O usuario se autentica por e-mail e senha, Google ou Apple. Depois do login o app lista apenas
os contatos compativeis com a regra do trabalho: quem entrou com e-mail e senha conversa com
quem entrou com Google ou Apple, e vice-versa. Cada conversa tem exatamente dois participantes,
identificados pelo `uid` do Authentication, e as mensagens ficam no Realtime Database com
atualizacao automatica nas duas pontas.

## Tecnologias

- React Native
- Expo SDK 54
- TypeScript
- Firebase Authentication
- Firebase Realtime Database

## Servicos Firebase

- **Authentication**: provedores E-mail/senha, Google e Apple.
- **Realtime Database**: nos `users`, `conversations` e `messages`, com regras de seguranca
  publicadas (arquivo `database.rules.json`).

## Como executar

```bash
npm install
npx expo start
```

Use `a` para Android, `i` para iOS e `w` para o navegador.

## Configuracao do Firebase

1. Crie um projeto no console do Firebase.
2. Registre um app Web e copie o objeto `firebaseConfig`.
3. Cole os valores em `src/config/env.ts`.
4. Em Authentication > Sign-in method, ative E-mail/senha, Google e Apple.
5. Em Build > Realtime Database, crie o banco e publique o conteudo de `database.rules.json`
   na aba Regras.

## Estrutura do projeto

```
App.tsx
database.rules.json
src/
  components/
    ChatInput.tsx
    ErrorMessage.tsx
    Loading.tsx
    MessageBubble.tsx
    UserItem.tsx
  config/
    env.ts
  contexts/
    AuthContext.tsx
  hooks/
    useAuth.ts
    useChat.ts
    useContacts.ts
  screens/
    ChatScreen.tsx
    LoginScreen.tsx
    UsersScreen.tsx
  services/
    authService.ts
    chatService.ts
    firebase.ts
    userService.ts
  types/
    chat.ts
    user.ts
  utils/
    chatRules.ts
  theme.ts
```

## Regra de comunicacao entre provedores

Implementada em `src/utils/chatRules.ts`. Exatamente um dos dois lados precisa ser `password`,
o que ja elimina todas as combinacoes proibidas.

| Usuario logado com | Ve na lista de contatos |
| --- | --- |
| E-mail e senha | Google e Apple |
| Google | E-mail e senha |
| Apple | E-mail e senha |

---

# Prints da aplicacao

## 1. Autenticacao

### 1.1 Tela de login

![Tela de login](docs/prints/01-login.png)

### 1.2 Cadastro com e-mail e senha

![Cadastro](docs/prints/02-cadastro.png)

### 1.3 Tratamento de credenciais invalidas

![Erro de credencial](docs/prints/03-erro-credencial.png)

### 1.4 Loading durante a autenticacao

![Loading no login](docs/prints/04-loading-login.png)

### 1.5 Login com Google

![Login com Google](docs/prints/05-login-google.png)

### 1.6 Login com Apple

![Login com Apple](docs/prints/06-login-apple.png)

### 1.7 Usuarios criados no Firebase Authentication

Print do console mostrando os usuarios e a coluna de provedor.

![Usuarios no Authentication](docs/prints/07-console-authentication.png)

## 2. Regra entre provedores

### 2.1 Contatos vistos por um usuario de e-mail e senha

Deve listar apenas usuarios Google e Apple.

![Contatos do usuario e-mail e senha](docs/prints/08-contatos-password.png)

### 2.2 Contatos vistos por um usuario Google ou Apple

Deve listar apenas usuarios de e-mail e senha.

![Contatos do usuario Google](docs/prints/09-contatos-google.png)

### 2.3 Nenhum contato disponivel

Estado exibido quando nao existe usuario compativel.

![Sem contatos](docs/prints/10-sem-contatos.png)

## 3. Chat

### 3.1 Conversa sem mensagens

![Conversa vazia](docs/prints/11-chat-vazio.png)

### 3.2 Mensagens enviadas e recebidas

Diferenciacao visual entre os dois lados.

![Conversa com mensagens](docs/prints/12-chat-mensagens.png)

### 3.3 Atualizacao em tempo real

Os dois dispositivos lado a lado com a mesma conversa aberta.

![Tempo real](docs/prints/13-tempo-real.png)

## 4. Realtime Database

### 4.1 No `users`

![No users](docs/prints/14-database-users.png)

### 4.2 No `conversations`

Mostrando os dois participantes da conversa.

![No conversations](docs/prints/15-database-conversations.png)

### 4.3 No `messages`

Mostrando `senderId`, `receiverId`, `text` e `createdAt`.

![No messages](docs/prints/16-database-messages.png)

### 4.4 Regras de seguranca publicadas

![Regras do banco](docs/prints/17-database-regras.png)

## 5. Logout

Retorno para a tela de autenticacao apos encerrar a sessao.

![Logout](docs/prints/18-logout.png)

---

## Observacoes de execucao

- **E-mail e senha**: funciona no Android, iOS e navegador pelo Expo Go.
- **Google**: executado no navegador, onde o app usa `signInWithPopup`. No celular o fluxo OAuth
  exige um development build, entao o botao informa isso ao usuario.
- **Apple**: implementado em `src/services/authService.ts` com nonce, `identityToken` e
  `OAuthProvider('apple.com')`. A execucao depende de dispositivo iOS com development build.
