import express from 'express'
import routerProduct from './routers/routerProduct'
import routerUser from './routers/routerUser'
const app = express()

app.use(express.json())
app.use('/api/produtos',routerProduct)
app.use('/api/usuarios',routerUser)

export default app
