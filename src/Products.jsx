import s from './Products.module.css'
import Tilt from 'react-parallax-tilt'
import Card from './components/card'
import {Menu} from './components/menu'

function Products(){
    return(
        <>
            <Menu/>
            <section className={s.wrapProducts}>
                <Card imagem={teste} titulo={"Titulo 1"} texto={"tetxo sobre o titulo 01"}/> 
                <Card imagem={teste} titulo={"Titulo 2"} texto={"tetxo sobre o titulo 02"}/> 
                <Card imagem={teste} titulo={"Titulo 3"} texto={"tetxo sobre o titulo 03"}/> 
                <Card imagem={teste} titulo={"Titulo 4"} texto={"tetxo sobre o titulo 04"}/> 
                <Card imagem={teste} titulo={"Titulo 5"} texto={"tetxo sobre o titulo 05"}/> 
                <Card imagem={teste} titulo={"Titulo 6"} texto={"tetxo sobre o titulo 06"}/> 
                <Card imagem={teste} titulo={"Titulo 7"} texto={"tetxo sobre o titulo 07"}/> 
                <Card imagem={teste} titulo={"Titulo 8"} texto={"tetxo sobre o titulo 08"}/> 
                <Card imagem={teste} titulo={"Titulo 9"} texto={"tetxo sobre o titulo 09s"}/> 
            </section>
        </>
    )
}

export default Products