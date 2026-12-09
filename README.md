# Miolo 0.2 Alpha

Projeto de teste Expo SDK 58. Extraia em uma pasta nova. Exporte um backup da versao anterior antes de trocar. Nao apague a pasta antiga.

No PowerShell do VS Code, dentro da pasta:

1. npm.cmd install
2. npx.cmd expo install react-native-svg @react-native-community/datetimepicker
3. npx.cmd expo install --fix
4. node prepare-fonts.cjs "..\fontes-miolo" (se a pasta de fontes estiver ao lado desta)
5. npx.cmd expo-doctor
6. npm.cmd test
7. npx.cmd expo start --clear

Use a mesma conta Expo no computador e celular. Teste antes de compilar. Fontes nao incluidas; use arquivos licenciados. Notificacoes locais apenas; alarmes nativos persistentes ainda nao implementados. Formulario de eventos inclui titulo, data, inicio, fim, local, categoria e recorrencia; cor e lembrete de evento pendentes. Calendario consulta automaticamente apos autorizacao; acesso depende do dispositivo. Nao ha teste de dispositivo ou compilacao nativa nesta entrega.

## Build independente

Apos validar, execute npx.cmd eas-cli@latest build:configure e depois npx.cmd eas-cli@latest build --platform android --profile preview. Para iOS, conta Apple Developer paga e registro de dispositivo com npx.cmd eas-cli@latest device:create, depois npx.cmd eas-cli@latest build --platform ios --profile preview. Verifique custos e limites da conta antes de confirmar. O perfil production e destinado a lojas, nao a instalacao direta.
