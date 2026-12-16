import {ProductCard} from "../site";
import {pizzas} from "../data";
export default function Pizzas(){return <main className="inner-page"><section className="page-hero pizza-page-hero"><span className="eyebrow">THE MAIN EVENT</span><h1>IN CRUST<br/>WE <em>TRUST.</em></h1><p>Golden edges, generous toppings and a whole lot of personality.</p></section><section className="section-wrap menu-section"><div className="product-grid">{pizzas.map(p=><ProductCard key={p.name} {...p}/>)}</div></section></main>}
