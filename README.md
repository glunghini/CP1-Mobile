E# Chat com Firebase
E# Chat com Firebase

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

<img width="438" height="826" alt="image" src="https://github.com/user-attachments/assets/d3c89418-7a49-4852-8722-41876c83c14e" />

### 1.2 Cadastro com e-mail e senha

<img width="440" height="828" alt="image" src="https://github.com/user-attachments/assets/543b6d48-dde8-4f0c-b037-4e707e94f00f" />

### 1.3 Tratamento de credenciais invalidas

<img width="440" height="828" alt="image" src="https://github.com/user-attachments/assets/22332222-eff4-4a36-a42e-361f6a8c694c" />


### 1.4 Login com Google

<img width="439" height="828" alt="image" src="https://github.com/user-attachments/assets/6dd6067a-69fe-495a-beb6-bac50a422f66" />


### 1.5 Usuarios criados no Firebase Authentication

Print do console mostrando os usuarios e a coluna de provedor.

<img width="934" height="246" alt="image" src="https://github.com/user-attachments/assets/67db4d91-2eea-4f08-91a9-65f3dda55941" />


## 2. Regra entre provedores

### 2.1 Contatos vistos por um usuario de e-mail e senha

Deve listar apenas usuarios Google e Apple.

<img width="440" height="828" alt="image" src="https://github.com/user-attachments/assets/31970978-695b-4456-b5e0-e3db44502698" />

### 2.2 Contatos vistos por um usuario Google ou Apple

Deve listar apenas usuarios de e-mail e senha.

<img width="440" height="826" alt="image" src="https://github.com/user-attachments/assets/b6a91882-3726-4d09-8118-755428b57b68" />


## 3. Chat

### 3.1 Mensagens enviadas e recebidas

Diferenciacao visual entre os dois lados.

<img width="406" height="830" alt="image" src="https://github.com/user-attachments/assets/280c0418-53cf-4e25-9914-eccab67b2ce0" />


### 3.2 Atualizacao em tempo real

Os dois dispositivos lado a lado com a mesma conversa aberta.

<img width="1007" height="982" alt="image" src="https://github.com/user-attachments/assets/0f11d6ce-9058-4bb4-bbae-c3d05ce3bb8c" />


## 4. Realtime Database

### 4.1 No `users`

<img width="435" height="464" alt="image" src="https://github.com/user-attachments/assets/e650346d-5819-44f9-ae14-21e07002139e" />


### 4.2 No `conversations`

Mostrando os dois participantes da conversa.

<img width="613" height="296" alt="image" src="https://github.com/user-attachments/assets/38d32626-1203-47b9-bf78-e24cdd7ae848" />


### 4.3 No `messages`

Mostrando `senderId`, `receiverId`, `text` e `createdAt`.

<img width="580" height="509" alt="image" src="https://github.com/user-attachments/assets/5f374cd0-bca0-48d7-bce8-2fe890a3fd08" />


### 4.4 Regras de seguranca publicadas

<img width="1158" height="359" alt="image" src="https://github.com/user-attachments/assets/182a150d-c3db-4492-98a7-4acfdbbee4e7" />


---

## Observacoes de execucao

- Não consegui executar login pela Apple, exigia uma conta premium.
