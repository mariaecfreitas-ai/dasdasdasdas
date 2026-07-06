import express from 'express';
import {prisma} from "./lib/prisma.ts"
import cors from 'cors';
const app = express();
const port = 3000;
app.use (express.json())
app.use(cors());

app.get('/produtos', async (req, res) => {
    try{
        const produtos = await prisma.produtos.findMany();
        return res.json(produtos)
    }
    catch(error){
        return res.status(400).json('Erro ao buscar os produtos')
    }
})

//rota pra buscar produto por ID
app.get('/produtos/:id', async (req, res) =>{
    const {id} = req.params;
    try{
        const buscarProduto = await prisma.produtos.findUnique({
            where: {id: Number(id)}
        })
        return res.json(buscarProduto)
    }
    catch(error){
        return res.status(404).json('Produto não encontrado')
    }
})

//rota pra postar produtos
app.post('/produtos', async (req, res) => {
    const { Nome, Categoria, quantidade } = req.body;
    try{
        const novoProduto = await prisma.Produtos.create({
            data: {
                Nome,
                Categoria,
                quantidade: parseInt(quantidade, 10)
            }
        });
        return res.status(201).json(novoProduto);
    }
        catch(error) {
            return res.status(400).json('Erro ao postar o produto')
        }
});

//rota pra atualizar produtos
app.put('/produtos/:id', async (req, res) =>{
    const {id} = req.params;
    const {Nome, Categoria, quantidade} = req.body;
    try{
        const updateProduto = await prisma.produtos.update({
            where: {id: Number(id)},
            data: {
                Nome,
                Categoria,
                quantidade: Number(quantidade, 10)
            }
        });
        return res.json(updateProduto);
    }
    catch(error){
        return res.status(400).json('Erro ao atualizar o produto')
    }
        });

//rota pra deletar produtos
app.delete('/produtos/:id', async (req, res) =>{
    const{id} = req.params;
    try{
        const deletarProduto = await prisma.produtos.delete({
            where: {id: Number(id)}
        })
        return res.status(204).json('Produto deletado com sucesso');
    }
    catch (error){
        return res.status(400).json('Erro ao deletar o produto')
    }
}) 
           