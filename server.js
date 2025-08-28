import express from 'express'
import { PrismaClient } from './generated/prisma/index.js'

const prisma = new PrismaClient()

const app = express()
app.use(express.json())



app.post('/usuarios', async (req, res) =>{

    await prisma.user.create({
    data:{
        email: req.body.email,
        name: req.body.name,
        age: req.body.age
    }

    })
    res.status(201).json(req.body)
    
})
app.get('/usuarios', async (req, res) => {
    try {
        const filters = {}
        
        if (req.query.name) filters.name = req.query.name
        if (req.query.email) filters.email = req.query.email
        if (req.query.age) filters.age = Number(req.query.age) // 🔹 converter para número

        const usuarios = await prisma.user.findMany({ where: filters })
        res.status(200).json(usuarios)
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar usuários', details: error.message })
    }
})

app.put('/usuarios/:id', async (req, res) =>{

    await prisma.user.update({
        where: {
            id: req.params.id
        },
    data:{
        email: req.body.email,
        name: req.body.name,
        age: req.body.age
    }

    })
    res.status(201).json(req.body)
    

})
app.delete('/usuarios/:id',async(req, res) =>{

    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json({message: 'Usuario deletado'})

})

app.listen(3000)
/*Criar Api de usuario

    -Criar um usuario
    -Listar todos os usuarios
    -Editar um usuario
    -Deletar um usuario

    arthur
    7dYenBpGcWRtF5Y

*/
