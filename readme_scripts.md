## Скрипты для работы с OFT (redeploy → verify → wire → mint → balance → send)

### Предварительно
- Должны быть заданы переменные окружения:
  - `PRIVATE_KEY` — приватный ключ деплойера
  - `RPC_URL_HOLESKY`, `RPC_URL_SEPOLIA`
  - `ETHERSCAN_API_KEY`
- Используются V2 EID: Holesky `40217`, Sepolia `40161`.

### Деплой/пере-деплой
- Файл: `scripts/redeploy.ts`
- Запуск:
```bash
pnpm hardhat run scripts/redeploy.ts --network holesky-testnet
pnpm hardhat run scripts/redeploy.ts --network sepolia-testnet
```

### Верификация в эксплорере
- Файл: `scripts/verify.ts`
- Запуск (на активной сети):
```bash
pnpm hardhat run scripts/verify.ts --network holesky-testnet
pnpm hardhat run scripts/verify.ts --network sepolia-testnet
```

### Связывание (wire) через публичную инфраструктуру LZ
- Файл: `scripts/wire.ts`
- Запуск:
```bash
pnpm hardhat run scripts/wire.ts
```

### Минт токенов (onlyOwner)
- Файл: `scripts/mint.ts`
- Параметры: переменная окружения `amount` (по умолчанию `1000000`), `to` (опционально)
- Запуск:
```bash
pnpm hardhat run scripts/mint.ts --network holesky-testnet
# или явно задать получателя/сумму
amount=250000 to=0xYourAddress pnpm hardhat run scripts/mint.ts --network holesky-testnet
```

### Проверка баланса
- Файл: `scripts/check-balances.ts`
- Запуск:
```bash
pnpm hardhat run scripts/check-balances.ts --network holesky-testnet
pnpm hardhat run scripts/check-balances.ts --network sepolia-testnet
```

### Тестовая отправка Holesky → Sepolia
- Файл: `scripts/send.ts`
- Параметры: переменные окружения `AMOUNT` (по умолчанию `100`), `TO_ADDRESS` (по умолчанию — адрес первого аккаунта)
- Запуск:
```bash
AMOUNT=100 TO_ADDRESS=0xYourAddress pnpm hardhat run scripts/send.ts --network holesky-testnet
```

## Полный пример прогона
```bash
# 1) Redeploy + Verify
pnpm hardhat run scripts/redeploy.ts --network holesky-testnet
pnpm hardhat run scripts/verify.ts   --network holesky-testnet
pnpm hardhat run scripts/redeploy.ts --network sepolia-testnet
pnpm hardhat run scripts/verify.ts   --network sepolia-testnet

# 2) Wire (пиры, библиотеки, enforced options)
pnpm hardhat run scripts/wire.ts

# 3) Mint 1,000,000 на Holesky
pnpm hardhat run scripts/mint.ts --network holesky-testnet

# 4) Балансы до отправки
pnpm hardhat run scripts/check-balances.ts --network holesky-testnet
pnpm hardhat run scripts/check-balances.ts --network sepolia-testnet

# 5) Отправка 100 Holesky → Sepolia
AMOUNT=100 TO_ADDRESS=0xYourAddress pnpm hardhat run scripts/send.ts --network holesky-testnet

# 6) Балансы после отправки
pnpm hardhat run scripts/check-balances.ts --network holesky-testnet
pnpm hardhat run scripts/check-balances.ts --network sepolia-testnet
```

## Полезные адреса (текущие деплои)
- Holesky `QuasiUsdtOFT`: `0x294AeA65A885CcbC27b5DCf89F7D4e54722d82A4`
- Sepolia `QuasiUsdtOFT`: `0x99e39EBEd9f16B108BBaF78Af8009e45e3c55569`


