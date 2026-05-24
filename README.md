# CRMProject

## Запуск

```bash
# Backend
cd src/backend/ContactService
dotnet run --project ContactApplication.API/ContactApplication.API.csproj

# Frontend
cd src/frontend
npm install
npm start
```

- Backend: http://localhost:5137
- Frontend: http://localhost:4200

## Сборка

```bash
# Backend
cd src/backend/ContactService
dotnet build ContactApplication.slnx

# Frontend
cd src/frontend
npm run build
```