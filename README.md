## INSTALLATION

```bash
git clone https://github.com/rhyei/smtlog.git
```

## CONFIGURATION

### STEP 1: ENVIRONMENT

Configure `.env` in the **root** directory following example in the `.env.example` file.

Example configuration:

```dotenv
BACKEND_PORT=5555
FRONTEND_PORT=8080
DB_URL=/app/database.sqlite
ADMIN_CODE=YOURCODE
VITE_API_BASE_URL=http://localhost:${BACKEND_PORT}
```

### STEP 2: DATABASE FILE

Create empty file in the **root** directory named `database.sqlite`

## UPDATING

```bash
cd smtlog # Be sure that you are inside the project directory
git pull
docker compose build
```

## BUILDING

```bash
cd smtlog
docker compose build
```

## RUNNING

```bash
cd smtlog
docker compose up -d # -d === in background
```
