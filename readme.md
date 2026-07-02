# Node - JS - Express - DB - Skeleton for fast test apps

First  

```code
pnpm i
```

Environment Variables  

On `.env`  

```codeenv

PORT=
DB_CNN_STRING=
```

Packages

```code
express
express-validator
cors
mongoose / pg / xyz
bryptjs

pnpm add express cors express-validator mongoose bcryptjs
pnpm add -D nodemon

On scripts

"dev": "nodemon app.js"
```

How add more models for interactions with db's??  
New file on `/models`, `/routes`, `/controllers`, `/helpers`, if i need middlewares, type on `/middlewares`  

```code

/models/xyz/user.js
/models/zyx/cat.js

/routes/user.js
/routes/cat.js

/controllers/user.js
/controllers/cat.js
```

## ToDo

- relationships, another extra model
- change db with commands
- tsc
- docker
- docker dbs and observability
