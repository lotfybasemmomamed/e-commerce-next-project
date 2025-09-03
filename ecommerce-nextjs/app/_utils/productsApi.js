const {default: axiosClient} = require('./axiosClient')
const getLatestProduct = ()=> axiosClient.get('/products?populate=*')
const getProductById = (id)=> axiosClient.get(`/products/${id}?populate=*`)
const getProductByCatogory = (catogory)=> axiosClient.get(`/products?filters[catogory][$eq]=${catogory}&populate=*`)

export default {
    getLatestProduct,
    getProductById,
    getProductByCatogory
}