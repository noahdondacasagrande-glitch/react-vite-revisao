import s from './Products.module.css'
import Tilt from 'react-parallax-tilt'
import {Card} from './components/card'
import {Menu} from './components/menu'
import dados from './mock/produtos.json'

function Products(){
    return(
        <>
            <Menu/>
            <section className={s.wrapProduct}>

                {dados.map((item) => {
                    return(
                        <div key={item.id}>
                            <Card imagem={item.imagem} titulo={item.texto} texto={"item.texto"}/> 
                        </div>
                        
                    )
                })}
                
            </section>
        </>
    )
}

export default Products