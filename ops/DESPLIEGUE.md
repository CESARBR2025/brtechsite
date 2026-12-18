# Despliegue — sitio BR TECH (`brt-prod-01` + Dokploy)

## Estado

- Servidor `brt-prod-01` desde el 2026-12-18. Dokploy: proyecto `brtech`.
- App `brtech-web` (interno `brtech-web-bbrf09`): Dockerfile, auto-deploy desde `main`,
  512 MB / 1 CPU, dominios `brtechds.com` y `www.brtechds.com` (Let's Encrypt; el apex
  redirige a `www`).
- Base: servicio Postgres 17 `brtech-db` (interno `brtech-db-syq2ev`, 256 MB / 0.5 CPU), base
  `brtech`. Superusuario `brtech_admin` (solo operación); la app usa `brtech_app` (dueño de las
  tablas, `CONNECTION LIMIT 5`, `statement_timeout=10s`, `idle_in_transaction_session_timeout=15s`).

## Variables de entorno (Dokploy → el servicio → Environment)

```
DATABASE_URL=postgresql://brtech_app:<PASSWORD>@brtech-db-syq2ev:5432/brtech
DB_POOL_MAX=3
PANEL_PASSWORD=<contraseña fuerte del panel>
PANEL_SESSION_SECRET=<openssl rand -hex 32>
SITE_URL=https://<dominio del sitio>
RESEND_API_KEY=<key de Resend>
CONTACT_TO_EMAIL=barcenasrosalescesarivan@gmail.com
NODE_ENV=production
```

Para mostrar transferencia bancaria en las notas de servicio, configura también
`PAGO_BANCO`, `PAGO_TITULAR` y `PAGO_CLABE` (18 dígitos, con verificador válido).
Son opcionales: si falta alguna o la CLABE es inválida, la página invita a pedir
los datos por WhatsApp. Sus valores se definen en Dokploy, nunca en el código.

El host es el nombre interno de Dokploy, con su sufijo (*Internal Host* del servicio `brtech-db`).
El `<PASSWORD>` de `brtech_app` está en el gestor de contraseñas (`brt-prod-01 / brtech_app`),
no en el repo. Para rotarlo, en el servidor:
`docker exec -it $(docker ps -qf name=brtech-db) psql -U brtech_admin -d brtech -c "ALTER ROLE brtech_app PASSWORD '...';"`
y luego actualizar `DATABASE_URL` en Dokploy y volver a desplegar.

## Build

- En `brt-prod-01` (Dokploy, app `brtech-web`): **Build Type = Dockerfile**,
  **Dockerfile Path** `Dockerfile`, **Docker Context Path** `.` (vacío deja a Docker
  sin los archivos del repo), puerto **3000**.
- La imagen usa la salida `standalone` (`NEXT_STANDALONE=1` dentro del Dockerfile)
  y arranca con `node server.js`; `/api/salud` es el healthcheck.
- Las migraciones siguen siendo manuales; ver «Migraciones en cada release».

## Migraciones en cada release

Se aplican a mano desde la Mac, por el túnel (ver «Desarrollo local»): la imagen no trae
`node-pg-migrate`.

```
npm run migrate:up
```

## Backups

`brt-prod-01` respalda `brtech` cada hora (`pg_dump -Fc` + roles, cifrado con `age`) en
Backblaze B2, con 30 días de retención. Los scripts de operación viven fuera de este repo.

## Desarrollo local

Túnel SSH a la base de `brt-prod-01` (el puerto 5433 está cerrado en el firewall; solo se
llega por el túnel):

```
ssh -i ~/.ssh/id_ed25519_brt_prod -o IdentitiesOnly=yes -o ServerAliveInterval=30 -N -L 5433:127.0.0.1:5433 root@167.233.104.1
```

En `.env.local`: `DATABASE_URL=postgresql://brtech_app:<PASSWORD>@127.0.0.1:5433/brtech`.
Ojo: es la base de producción.

Luego `npm run dev`. Migraciones: `npm run migrate:up`.
